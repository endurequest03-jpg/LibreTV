import { NextResponse } from 'next/server';
import { guardRequest, jsonError } from '@/lib/api-guard';

export const runtime = 'nodejs';

/**
 * BJ 切片动态源：按主播 ID 实时拉 B站搜索结果，站内内嵌播放。
 * 像电视源一样只引用源站，不下载、不转存。静态 bj-data 为兜底，
 * 本接口失败（源站限流等）时前端静默只用静态数据。
 */
const cache = new Map<string, { at: number; clips: BjClipOut[] }>();
const TTL = 60 * 60 * 1000;

interface BjClipOut {
  source: 'bilibili';
  vid: string;
  title: string;
}

const BAD = /talkcam|talk cam|asmr|聊天|访谈|reaction|看视频|游戏|먹방|먹캠|토크/i;

function durSec(s: string): number {
  const parts = s.split(':').map((x) => parseInt(x, 10));
  if (parts.some((x) => !Number.isFinite(x))) return 0;
  return parts.reduce((acc, x) => acc * 60 + x, 0);
}

async function biliPage(keyword: string, page: number): Promise<BjClipOut[]> {
  const url =
    'https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=' +
    encodeURIComponent(keyword) +
    `&page=${page}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
      Referer: 'https://search.bilibili.com/',
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return [];
  const json = (await res.json()) as {
    data?: { result?: { bvid?: string; title?: string; duration?: string }[] };
  };
  const out: BjClipOut[] = [];
  for (const v of json.data?.result ?? []) {
    const title = (v.title ?? '').replace(/<[^>]+>/g, '').trim();
    if (!v.bvid || !title) continue;
    if (BAD.test(title)) continue;
    const sec = durSec(v.duration ?? '');
    if (sec && (sec < 25 || sec > 1800)) continue;
    out.push({ source: 'bilibili', vid: v.bvid, title: title.slice(0, 80) });
  }
  return out;
}

export async function GET(req: Request) {
  const guard = guardRequest(req);
  if (guard) return guard;
  const { searchParams } = new URL(req.url);
  const id = (searchParams.get('id') ?? '').trim();
  const name = (searchParams.get('name') ?? '').trim();
  if (!id || id.length > 40) return jsonError('缺少主播 ID', 400);

  const hit = cache.get(id);
  if (hit && Date.now() - hit.at < TTL) {
    return NextResponse.json({ clips: hit.clips });
  }

  try {
    // 未知主播合集：用通用关键词拉源站零碎切片
    const keywords =
      id === 'unknown'
        ? ['韩国BJ 热舞', 'BJ舞蹈', '韩国女主播 热舞']
        : [id, id, id];
    const pages = await Promise.all(
      id === 'unknown'
        ? keywords.flatMap((k) => [biliPage(k, 1), biliPage(k, 2)])
        : [biliPage(id, 1), biliPage(id, 2), biliPage(id, 3)]
    );
    const seen = new Set<string>();
    const clips: BjClipOut[] = [];
    for (const c of pages.flat()) {
      if (seen.has(c.vid)) continue;
      if (
        id !== 'unknown' &&
        !c.title.toLowerCase().includes(id.toLowerCase()) &&
        !(name && c.title.includes(name))
      ) {
        continue;
      }
      seen.add(c.vid);
      clips.push(c);
      if (clips.length >= (id === 'unknown' ? 60 : 30)) break;
    }
    cache.set(id, { at: Date.now(), clips });
    return NextResponse.json({ clips });
  } catch {
    return NextResponse.json({ clips: [] });
  }
}
