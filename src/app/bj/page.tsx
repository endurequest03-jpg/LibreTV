'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Header } from '@/components/header';
import { SiteFooter } from '@/components/site-footer';
import { BJ_STREAMERS, TG_CHANNELS, type BjClip, type BjStreamer } from '@/lib/bj-data';
import { cn } from '@/lib/utils';

const PLATFORMS = ['全部', 'SOOP', 'PandaTV', 'Twitch', '斗鱼', '虎牙', '合集', '有切片'] as const;
type PlatformFilter = (typeof PLATFORMS)[number];

const tagsOf = (s: BjStreamer) => s.tags ?? ['BJ', s.name, s.platform];

export default function BjPage() {
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState<PlatformFilter>('全部');
  const [tag, setTag] = useState<string>('BJ');
  const [selected, setSelected] = useState<BjStreamer | null>(null);
  const [currentClip, setCurrentClip] = useState<BjClip | null>(null);
  const [liveClips, setLiveClips] = useState<BjClip[]>([]);
  const [autoNext, setAutoNext] = useState(true);
  const [clipQuery, setClipQuery] = useState('');
  const [clipGroup, setClipGroup] = useState('全部');
  const [clipLimit, setClipLimit] = useState(60);
  const [proxyFailed, setProxyFailed] = useState(false);
  const autoNextRef = useRef(true);
  const clipsRef = useRef<BjClip[]>([]);
  const currentRef = useRef<BjClip | null>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BJ_STREAMERS.filter((s) => {
      if (tag && !tagsOf(s).includes(tag)) return false;
      if (platform === '有切片' && s.clips.length === 0) return false;
      if (platform !== '全部' && platform !== '有切片' && s.platform !== platform) return false;
      if (q && !s.id.toLowerCase().includes(q) && !s.name.includes(q)) return false;
      return true;
    });
  }, [query, platform, tag]);


  // 大合集（Yandex/未知）二级分组：从标题里匹配已知主播ID/名
  const groupOf = (clip: BjClip): string => {
    const t = clip.title.toLowerCase();
    let best = '';
    for (const st of BJ_STREAMERS) {
      if (st.id === 'yandex' || st.id === 'unknown') continue;
      if (st.id.length >= 4 && t.includes(st.id.toLowerCase()) && st.id.length > best.length) best = st.id;
    }
    return best || '其他';
  };
  const allClips = useMemo(() => (selected ? [...selected.clips, ...liveClips] : []), [selected, liveClips]);
  const clipGroups = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of allClips) m.set(groupOf(c), (m.get(groupOf(c)) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allClips]);
  const visibleClips = useMemo(() => {
    const q = clipQuery.trim().toLowerCase();
    return allClips.filter((c) =>
      (clipGroup === '全部' || groupOf(c) === clipGroup) &&
      (!q || c.title.toLowerCase().includes(q)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allClips, clipQuery, clipGroup]);

  // 搜索标签入口：/bj?tag=BJ|主播名 初始化筛选，单主播时直接打开
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get('tag')?.trim();
    if (!raw) return;
    const norm =
      raw.toLowerCase() === 'bj' || raw.toLowerCase() === 'asmr'
        ? 'BJ'
        : raw.toLowerCase() === 'yandex'
          ? 'Yandex'
          : raw;
    setTag(norm);
    const hits = BJ_STREAMERS.filter((s) => tagsOf(s).includes(norm));
    if (hits.length === 1) openStreamer(hits[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openStreamer = (s: BjStreamer) => {
    setSelected(s);
    setClipQuery(''); setClipGroup('全部'); setClipLimit(60);
    setCurrentClip(s.clips[0] ?? null);
    setLiveClips([]);
    // 动态源：按主播 ID 实时拉源站搜索补充切片（只引用源站播放）
    fetch(`/api/bj-clips?id=${encodeURIComponent(s.id)}&name=${encodeURIComponent(s.name)}`)
      .then((r) => (r.ok ? r.json() : { clips: [] }))
      .then((d: { clips?: BjClip[] }) => {
        const have = new Set(s.clips.map((c) => c.vid));
        const extra = (d.clips ?? []).filter((c) => !have.has(c.vid));
        setLiveClips(extra);
        if (!s.clips[0] && extra[0]) setCurrentClip(extra[0]);
      })
      .catch(() => {});
    requestAnimationFrame(() => {
      playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  useEffect(() => { autoNextRef.current = autoNext; }, [autoNext]);
  useEffect(() => { currentRef.current = currentClip; }, [currentClip]);
  useEffect(() => { clipsRef.current = visibleClips.length ? visibleClips : (selected ? [...selected.clips, ...liveClips] : []); }, [selected, liveClips, visibleClips]);

  // 自动连播：用 postMessage 监听 YouTube 播放结束（ENDED=0），播下一条（末尾回到第一条循环）
  // 不用 YT.Player() 构造器：它会替换掉 iframe 元素并丢掉样式类，移动端播放器会塌成 0 高度看不见
  useEffect(() => {
    if (!currentClip || currentClip.source !== 'youtube') return;
    const onMsg = (e: MessageEvent) => {
      if (!String(e.origin).includes('youtube')) return;
      try {
        const d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        const state = d?.info?.playerState;
        if (state === 0 && autoNextRef.current) {
          const list = clipsRef.current;
          const idx = list.findIndex((c) => c.vid === currentRef.current?.vid && c.source === currentRef.current?.source);
          const next = list[idx + 1] ?? list[0];
          if (next && next !== currentRef.current) setCurrentClip(next);
        }
      } catch {}
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [currentClip]);

  const goNext = () => {
    if (!autoNextRef.current) return;
    const list = clipsRef.current;
    const idx = list.findIndex((c) => c.vid === currentRef.current?.vid && c.source === currentRef.current?.source);
    const next = list[idx + 1] ?? list[0];
    if (next && next !== currentRef.current) { setProxyFailed(false); setCurrentClip(next); }
  };

  const playClip = (clip: BjClip) => {
    setProxyFailed(false);
    setCurrentClip(clip);
    requestAnimationFrame(() => {
      playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-5">
        <section>
          <h1 className="text-xl font-bold text-content mb-1.5">BJ 切片</h1>
          <p className="text-sm text-muted leading-relaxed">
            韩国 BJ 舞蹈直播切片，按主播分类，全部在本页直接播放，不用跳其他网站。
            点 #BJ 看全部舞蹈切片，点 #Yandex 看 Yandex 上搜到的视频，点主播名标签只看她。
          </p>
        </section>

        {selected && (
          <section
            ref={playerRef}
            className="rounded-xl border border-line bg-surface-raised p-4 space-y-3 scroll-mt-20"
          >
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-content">
                {selected.name}
                <span className="ml-2 text-sm font-normal text-faint">{selected.id}</span>
              </h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-hover text-muted">
                {selected.platform}
              </span>
              {tagsOf(selected).map((tg) => (
                <button
                  key={tg}
                  onClick={() => setTag(tg)}
                  className={cn(
                    'text-xs px-2 py-0.5 rounded-full border',
                    tag === tg
                      ? 'bg-accent text-white border-accent'
                      : 'bg-chip text-muted border-line hover:text-content'
                  )}
                >
                  #{tg}
                </button>
              ))}
              <span className="text-xs text-faint">{selected.clips.length + liveClips.length} 条切片{liveClips.length > 0 ? `（含源站实时补充 ${liveClips.length} 条）` : ''}</span>
              <div className="ml-auto flex items-center gap-3 text-sm">
                <label className="flex items-center gap-1.5 text-muted cursor-pointer select-none">
                  <input type="checkbox" checked={autoNext} onChange={(e) => setAutoNext(e.target.checked)} className="w-4 h-4" />
                  自动连播
                </label>
                <button
                  className="text-muted hover:text-content"
                  onClick={() => {
                    setSelected(null);
                    setCurrentClip(null);
                  }}
                >
                  关闭
                </button>
              </div>
            </div>

            {currentClip ? (
              <>
                <div
                  className="w-full rounded-lg overflow-hidden bg-black shadow-lg"
                  style={{ aspectRatio: '16 / 9', minHeight: 200 }}
                >
                  {currentClip.source === 'youtube' && !proxyFailed ? (
                    <video
                      key={'proxy' + currentClip.vid}
                      src={`${process.env.NEXT_PUBLIC_YT_PROXY || 'https://benben-voice.tailee0212.ts.net'}/yt/${currentClip.vid}`}
                      style={{ display: 'block', width: '100%', height: '100%' }}
                      controls
                      autoPlay
                      playsInline
                      onEnded={goNext}
                      onError={() => setProxyFailed(true)}
                    />
                  ) : (
                  <iframe
                    id="bj-yt-player"
                    key={currentClip.source + currentClip.vid}
                    src={
                      currentClip.source === 'youtube'
                        ? `https://www.youtube-nocookie.com/embed/${currentClip.vid}?autoplay=1&playsinline=1&rel=0&enablejsapi=1`
                        : currentClip.source === 'odysee'
                          ? `https://odysee.com/$/embed/${currentClip.vid}`
                          : `https://vod.sooplive.com/player/${currentClip.vid}/embed?showChat=false&autoPlay=true`
                    }
                    title={`${selected.name} 舞蹈切片`}
                    style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    onLoad={(e) => {
                      // 订阅 YouTube 播放状态消息（自动连播用）
                      try {
                        (e.target as HTMLIFrameElement).contentWindow?.postMessage(
                          JSON.stringify({ event: 'listening', id: 'bj-yt-player' }),
                          '*'
                        );
                      } catch {}
                    }}
                  />
                  )}
                </div>
                <p className="text-xs text-faint truncate">{currentClip.title}</p>
                {allClips.length > 60 && (
                  <div className="space-y-2">
                    <input className="input h-9 w-full sm:w-72" placeholder="搜标题 / 主播ID..." value={clipQuery}
                      onChange={(e) => { setClipQuery(e.target.value); setClipLimit(60); }} aria-label="搜索切片" />
                    <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                      <button onClick={() => { setClipGroup('全部'); setClipLimit(60); }}
                        className={cn('btn btn-sm', clipGroup === '全部' ? 'btn-primary' : 'btn-ghost')}>全部 {allClips.length}</button>
                      {clipGroups.filter(([, n]) => n >= 3).map(([g, n]) => (
                        <button key={g} onClick={() => { setClipGroup(g); setClipLimit(60); }}
                          className={cn('btn btn-sm', clipGroup === g ? 'btn-primary' : 'btn-ghost')}>{g} {n}</button>
                      ))}
                    </div>
                    <p className="text-xs text-faint">筛出 {visibleClips.length} 条，已显示 {Math.min(clipLimit, visibleClips.length)} 条</p>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[70vh] overflow-y-auto pr-1">
                  {visibleClips.slice(0, clipLimit).map((clip, i) => (
                    <button
                      key={clip.source + clip.vid}
                      onClick={() => playClip(clip)}
                      title={clip.title}
                      className={cn(
                        'btn btn-md w-full justify-start truncate py-3 text-left',
                        clip.vid === currentClip.vid && clip.source === currentClip.source ? 'btn-primary' : 'btn-ghost'
                      )}
                    >
                      {i + 1}. {clip.title}
                    </button>
                  ))}
                </div>
                {visibleClips.length > clipLimit && (
                  <button className="btn btn-ghost w-full" onClick={() => setClipLimit((v) => v + 60)}>
                    加载更多（还剩 {visibleClips.length - clipLimit} 条）
                  </button>
                )}
              </>
            ) : (
              <p className="text-sm text-muted">这位主播的切片补充中，过段时间再来看看。</p>
            )}

            {selected.dates.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-content mb-2">
                  直播日期（{selected.dates.length}）
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {selected.dates.map((d) => (
                    <span key={d} className="chip bg-chip text-muted border border-line">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        <section className="flex flex-wrap items-center gap-2">
          <input
            className="input h-9 w-56"
            placeholder="搜主播 ID / 中文名..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="搜索主播"
          />
          {PLATFORMS.map((p) => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              className={cn('btn btn-sm', platform === p ? 'btn-primary' : 'btn-ghost')}
            >
              {p}
            </button>
          ))}
          <span className="text-xs text-muted flex items-center gap-1">
            标签：
            {['BJ', 'Yandex', '电报'].map((tg) => (
              <button
                key={tg}
                onClick={() => setTag(tg)}
                className={cn(
                  'px-2 py-0.5 rounded-full border',
                  tag === tg
                    ? 'bg-accent text-white border-accent'
                    : 'bg-chip text-muted border-line hover:text-content'
                )}
              >
                #{tg}
              </button>
            ))}
            {tag !== 'BJ' && tag !== 'Yandex' && tag !== '电报' && (
              <span className="px-2 py-0.5 rounded-full bg-accent text-white">#{tag}</span>
            )}
          </span>
          <span className="text-xs text-faint ml-auto">共 {filtered.length} 位主播</span>
        </section>

        <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filtered.map((s) => (
            <button
              key={s.id}
              onClick={() => openStreamer(s)}
              className={cn(
                'text-left rounded-xl border p-3 transition-colors hover:border-accent',
                selected?.id === s.id
                  ? 'border-accent bg-surface-raised'
                  : 'border-line bg-surface-raised/60'
              )}
            >
              {s.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={s.avatar}
                  alt={s.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover rounded-lg mb-2 bg-hover"
                />
              ) : (
                <div className="w-full aspect-square rounded-lg mb-2 bg-hover flex items-center justify-center text-3xl font-bold text-muted">
                  {s.name.slice(0, 1)}
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-content truncate">{s.name}</span>
                <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-hover text-muted shrink-0">
                  {s.platform}
                </span>
              </div>
              <div className="text-xs text-faint truncate mt-0.5">{s.id}</div>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {tagsOf(s).map((tg) => (
                  <span key={tg} className="text-[11px] px-1.5 py-0.5 rounded-full bg-chip text-muted">
                    #{tg}
                  </span>
                ))}
              </div>
              <div className="text-xs text-muted mt-2">
                {s.clips.length > 0 ? (
                  <span className="text-accent">{s.clips.length} 条切片</span>
                ) : (
                  <span>切片补充中</span>
                )}
              </div>
            </button>
          ))}
        </section>


        {(tag === 'BJ' || tag === '电报') && (
          <section className="space-y-3">
            <h2 className="text-base font-semibold text-content">
              电报频道
              <span className="ml-2 text-xs font-normal text-faint">
                频道内容无法内嵌播放，点卡片跳电报看
              </span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {TG_CHANNELS.filter((c) => tag === '电报' || c.tag === tag).map((c) => (
                <a
                  key={c.url}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl border border-line bg-surface-raised/60 p-3 transition-colors hover:border-accent"
                >
                  <div className="font-semibold text-content truncate">{c.name}</div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-chip text-muted">
                      #{c.tag}
                    </span>
                    <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-chip text-muted">
                      #电报
                    </span>
                  </div>
                  <div className="text-xs text-muted mt-2">
                    {c.subs ? `${Number(c.subs).toLocaleString()} 订阅 · ` : ''}点开去电报
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {filtered.length === 0 && tag !== '电报' && (
          <p className="text-sm text-muted text-center py-10">没找到这位主播，换个 ID 或名字试试。</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
