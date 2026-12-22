'use client';

import { useMemo, useRef, useState } from 'react';
import { Header } from '@/components/header';
import { SiteFooter } from '@/components/site-footer';
import { BJ_STREAMERS, type BjClip, type BjStreamer } from '@/lib/bj-data';
import { cn } from '@/lib/utils';

const PLATFORMS = ['全部', 'SOOP', 'PandaTV', 'Twitch', '合集', '有切片'] as const;
type PlatformFilter = (typeof PLATFORMS)[number];

export default function BjPage() {
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState<PlatformFilter>('全部');
  const [tag, setTag] = useState<string>('BJ');
  const [selected, setSelected] = useState<BjStreamer | null>(null);
  const [currentClip, setCurrentClip] = useState<BjClip | null>(null);
  const [liveClips, setLiveClips] = useState<BjClip[]>([]);
  const playerRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BJ_STREAMERS.filter((s) => {
      const tags = ['BJ', s.name, s.platform];
      if (tag && !tags.includes(tag)) return false;
      if (platform === '有切片' && s.clips.length === 0) return false;
      if (platform !== '全部' && platform !== '有切片' && s.platform !== platform) return false;
      if (q && !s.id.toLowerCase().includes(q) && !s.name.includes(q)) return false;
      return true;
    });
  }, [query, platform, tag]);

  const openStreamer = (s: BjStreamer) => {
    setSelected(s);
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-5">
        <section>
          <h1 className="text-xl font-bold text-content mb-1.5">BJ 切片</h1>
          <p className="text-sm text-muted leading-relaxed">
            韩国 BJ 舞蹈直播切片，按主播分类，全部在本页直接播放，不用跳其他网站。
            点 #BJ 看全部，点主播名标签只看她。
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
              {['BJ', selected.name, selected.platform].map((tg) => (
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
              <div className="ml-auto flex gap-2 text-sm">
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
                <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black">
                  <iframe
                    key={currentClip.source + currentClip.vid}
                    src={
                      currentClip.source === 'youtube'
                        ? `https://www.youtube-nocookie.com/embed/${currentClip.vid}?autoplay=1&rel=0`
                        : currentClip.source === 'soop'
                          ? `https://vod.sooplive.com/player/${currentClip.vid}/embed?showChat=false&autoPlay=true`
                          : `https://player.bilibili.com/player.html?bvid=${currentClip.vid}&autoplay=1&danmaku=0&high_quality=1`
                    }
                    title={`${selected.name} 舞蹈切片`}
                    className="absolute inset-0 w-full h-full"
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {[...selected.clips, ...liveClips].map((clip, i) => (
                    <button
                      key={clip.source + clip.vid}
                      onClick={() => setCurrentClip(clip)}
                      title={clip.title}
                      className={cn(
                        'btn btn-sm max-w-full truncate',
                        clip.vid === currentClip.vid && clip.source === currentClip.source ? 'btn-primary' : 'btn-ghost'
                      )}
                    >
                      {i + 1}. {clip.title}
                    </button>
                  ))}
                </div>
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
          <span className="text-xs text-muted">
            标签：
            <button
              onClick={() => setTag('BJ')}
              className="ml-1 px-2 py-0.5 rounded-full bg-accent text-white"
            >
              #{tag}
            </button>
            {tag !== 'BJ' && <span className="ml-1 text-faint">点 #BJ 看全部</span>}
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
                {['BJ', s.name, s.platform].map((tg) => (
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

        {filtered.length === 0 && (
          <p className="text-sm text-muted text-center py-10">没找到这位主播，换个 ID 或名字试试。</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
