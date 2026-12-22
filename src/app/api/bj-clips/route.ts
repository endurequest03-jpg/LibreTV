import { NextResponse } from 'next/server';
import { guardRequest, jsonError } from '@/lib/api-guard';

export const runtime = 'nodejs';

/**
 * BJ 切片动态源：按主播 ID 实时拉 YouTube 搜索结果，站内内嵌播放。
 * 无 API key，服务端抓 YouTube 搜索页的 ytInitialData 解析 videoRenderer。
 * 像电视源一样只引用源站，不下载、不转存。静态 bj-data 为兜底，
 * 本接口失败（源站限流等）时前端静默只用静态数据。
 * （原 B站动态源因切片打码已移除。）
 */
const cache = new Map<string, { at: number; clips: BjClipOut[] }>();
const TTL = 60 * 60 * 1000;

interface BjClipOut {
  source: 'youtube';
  vid: string;
  title: string;
}

const BAD = /talkcam|talk cam|asmr|聊天|访谈|reaction|看视频|游戏|먹방|먹캠|토크|gameplay|just chatting/i;

function durSec(s: string): number {
  const parts = s.split(':').map((x) => parseInt(x, 10));
  if (parts.some((x) => !Number.isFinite(x))) return 0;
  return parts.reduce((acc, x) => acc * 60 + x, 0);
}

interface VideoRenderer {
  videoId?: string;
  title?: { runs?: { text?: string }[] };
  lengthText?: { simpleText?: string };
}

function collectRenderers(node: unknown, out: VideoRenderer[], depth = 0): void {
  if (depth > 14 || out.length > 120 || node === null || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) collectRenderers(item, out, depth + 1);
    return;
  }
  const obj = node as Record<string, unknown>;
  if (obj.videoRenderer && typeof obj.videoRenderer === 'object') {
    out.push(obj.videoRenderer as VideoRenderer);
  }
  for (const value of Object.values(obj)) collectRenderers(value, out, depth + 1);
}

async function ytPage(keyword: string, asmr = false): Promise<BjClipOut[]> {
  const url =
    'https://www.youtube.com/results?search_query=' + encodeURIComponent(keyword);
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
      'Accept-Language': 'zh-CN,zh;q=0.9',
    },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return [];
  const html = await res.text();
  const match = html.match(/var ytInitialData = (\{.+?\});<\/script>/s);
  if (!match) return [];
  let data: unknown;
  try {
    data = JSON.parse(match[1]);
  } catch {
    return [];
  }
  const renderers: VideoRenderer[] = [];
  collectRenderers(data, renderers);
  const out: BjClipOut[] = [];
  for (const v of renderers) {
    const title = (v.title?.runs?.map((r) => r.text ?? '').join('') ?? '').trim();
    if (!v.videoId || v.videoId.length !== 11 || !title) continue;
    if (asmr ? !/asmr/i.test(title) : BAD.test(title)) continue;
    const sec = durSec(v.lengthText?.simpleText ?? '');
    if (sec && (sec < (asmr ? 60 : 25) || sec > (asmr ? 7200 : 1800))) continue;
    out.push({ source: 'youtube', vid: v.videoId, title: title.slice(0, 80) });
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
        ? ['韩国BJ 热舞', 'BJ舞蹈', '韩国女主播 热舞', 'Korean BJ dance']
        : id === 'asmr'
          ? ['韩国BJ ASMR', 'BJ ASMR', '韩国女主播 ASMR', 'Korean BJ ASMR']
          : [id, `${id} dance`];
    const pages = await Promise.all(keywords.map((k) => ytPage(k, id === 'asmr')));
    const seen = new Set<string>();
    const clips: BjClipOut[] = [];
    for (const c of pages.flat()) {
      if (seen.has(c.vid)) continue;
      if (
        id !== 'unknown' &&
        id !== 'asmr' &&
        !c.title.toLowerCase().includes(id.toLowerCase()) &&
        !(name && c.title.includes(name))
      ) {
        continue;
      }
      seen.add(c.vid);
      clips.push(c);
      if (clips.length >= (id === 'unknown' || id === 'asmr' ? 60 : 30)) break;
    }
    cache.set(id, { at: Date.now(), clips });
    return NextResponse.json({ clips });
  } catch {
    return NextResponse.json({ clips: [] });
  }
}
