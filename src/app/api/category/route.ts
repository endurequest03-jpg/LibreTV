import { NextResponse } from 'next/server';
import { guardRequest, jsonError } from '@/lib/api-guard';
import { cmsRequestHeaders, parseSearchList, resolveTypeIdByName } from '@/lib/cms-parser';
import { fetchUpstream, getCache, setCache } from '@/lib/fetch-utils';
import { checkUpstreamAllowed } from '@/lib/ssrf';
import type { CategoryResponse, SourceConfig } from '@/lib/types';

export const runtime = 'nodejs';

/**
 * 按分类浏览：点搜索结果卡片上的分类标签后，拉该源这个分类下的全部影片。
 *
 * Apple CMS（苹果CMS v10）的分类列表接口：
 *   {源}?ac=detail&t={分类ID}&pg={页码}
 * 分类 ID 是「每个源各自编号」的，同一个「AI漫剧」在量子、非凡里 ID 不同，
 * 所以这里必须一次只查一个源，不能跨源合并同名分类。
 *
 * 搜索响应偶尔不带 type_id，此时用分类名去 `?ac=list` 的 class 表里反查。
 */

interface CategoryBody {
  source: SourceConfig;
  /** 分类 ID；缺失时用 typeName 反查 */
  typeId?: string;
  typeName?: string;
  page?: number;
}

/** 源站每页条数不固定（多为 20），页码上限按 1~200 兜底，避免被构造超大页码刷源 */
const MAX_PAGE = 200;
/** 分类列表缓存：翻页来回切换时不再重复打源站 */
const CATEGORY_CACHE_TTL = 3 * 60 * 1000;

export async function POST(req: Request) {
  const guarded = guardRequest(req);
  if (guarded) return guarded;

  let body: CategoryBody;
  try {
    body = (await req.json()) as CategoryBody;
  } catch {
    return jsonError('请求格式错误', 400);
  }

  const source = body.source;
  if (!source || !/^https?:\/\//.test(source.url || '')) {
    return jsonError('无效的源地址', 400);
  }
  const typeName = (body.typeName || '').trim().slice(0, 60);
  // 分类 ID 一律按数字处理（苹果CMS 标准），非数字或缺失时走名称反查
  let typeId = String(body.typeId ?? '').trim();
  if (!/^\d+$/.test(typeId)) typeId = '';
  if (!typeId && !typeName) {
    return jsonError('缺少分类信息', 400);
  }

  const page = Math.min(MAX_PAGE, Math.max(1, Math.floor(Number(body.page) || 1)));

  // 用户可控地址发起服务端请求，必须先过 SSRF 校验
  const verdict = await checkUpstreamAllowed(source.url);
  if (!verdict.ok) return jsonError(verdict.reason, 400);

  const base = source.url.replace(/\/+$/, '');
  const headers = cmsRequestHeaders();

  try {
    // 分类 ID 缺失：先去源站分类表里按名字找
    if (!typeId) {
      const meta = await fetchUpstream(`${base}?ac=list`, { timeoutMs: 10000, headers });
      if (!meta.ok) return jsonError(`源站分类表请求失败 (HTTP ${meta.status})`, 502);
      typeId = resolveTypeIdByName(await meta.json(), typeName) || '';
      if (!typeId) {
        return jsonError(`该源没有名为「${typeName}」的分类（分类编号各源独立，可能只是这个源没收录）`, 404);
      }
    }

    const cacheKey = `category:${base}\n${typeId}\n${page}`;
    const cached = getCache<CategoryResponse>(cacheKey);
    if (cached) return NextResponse.json(cached);

    // ac=detail 会带完整播放地址（体积比 ac=list 大），12s 足够；失败不重试，避免翻页时越等越久
    const api = `${base}?ac=detail&t=${encodeURIComponent(typeId)}&pg=${page}`;
    const res = await fetchUpstream(api, { timeoutMs: 12000, headers });
    if (!res.ok) return jsonError(`分类列表请求失败 (HTTP ${res.status})`, 502);

    const data = await res.json();
    const list = parseSearchList(data, source);
    const rawPageCount = parseInt(String((data as { pagecount?: unknown })?.pagecount ?? '1'), 10);
    const rawTotal = parseInt(String((data as { total?: unknown })?.total ?? ''), 10);

    const payload: CategoryResponse = {
      list,
      page,
      pageCount: Number.isFinite(rawPageCount) ? Math.max(1, rawPageCount) : 1,
      total: Number.isFinite(rawTotal) && rawTotal >= 0 ? rawTotal : undefined,
      typeId,
      typeName: typeName || list[0]?.typeName,
    };
    setCache(cacheKey, payload, CATEGORY_CACHE_TTL);
    return NextResponse.json(payload);
  } catch (err) {
    const timedOut =
      err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
    return jsonError(
      timedOut ? '该源响应超时，稍后重试' : err instanceof Error ? err.message : '请求失败',
      timedOut ? 504 : 502
    );
  }
}
