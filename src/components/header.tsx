'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ThemeToggle } from './theme';
import { SourceManagerDrawer } from './source-manager';
import { HistoryPanel } from './history-panel';
import { requestShowDownloadManager } from './download-manager';
import { Icon } from './icon';
import { SearchHistoryDropdown, useSearchHistory } from './search-history';
import { cn } from '@/lib/utils';

/** é¡¶é¨å¯¼èªï¼Logoãæç´¢æ¡ï¼é¦é¡µå¤ï¼ãåå²ãè®¾ç½® */
export function Header({ showSearch = false }: { showSearch?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [query, setQuery] = useState('');
  // ä¸é¦é¡µæç´¢æ¡å±ç¨åä¸å¥ãæè¿æç´¢ãä¸æé»è¾
  const searchHistory = useSearchHistory(query);

  const submitSearch = (text: string) => {
    const q = text.trim().slice(0, 100);
    if (!q) return;
    searchHistory.close();
    // 标签搜索：#BJ / #主播名 跳切片页；裸词 Yandex / BJ（不带#）也跳对应标签页
    const bare = q.replace(/^#+/, '').trim();
    if (q.startsWith('#') || /^(yandex|bj)$/i.test(bare)) {
      const tag = /^yandex$/i.test(bare) ? 'Yandex' : /^bj$/i.test(bare) ? 'BJ' : bare || 'BJ';
      router.push(`/bj?tag=${encodeURIComponent(tag)}`);
      searchHistory.record(q);
      return;
    }
    router.push(`/?s=${encodeURIComponent(q)}`, { scroll: false });
    // é¡¶æ æç´¢ä¸å¹¶åå¥æè¿æç´¢ï¼æ­¤ååªæé¦é¡µä¼è®°å½ï¼
    searchHistory.record(q);
  };

  const pickHistory = (text: string) => {
    setQuery(text);
    submitSearch(text);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur border-b border-line">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" aria-label="LibreTV é¦é¡µ" className="flex items-center shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/icon-512.png" alt="LibreTV" className="w-7 h-7 rounded-lg" />
          </Link>

          {showSearch && (
            <form
              className="flex-1 max-w-xl hidden sm:block"
              onSubmit={(e) => {
                e.preventDefault();
                submitSearch(query);
              }}
            >
              <div ref={searchHistory.containerRef} className="relative">
                <input
                  className={cn(
                    'input w-full h-9',
                    // å±å¼æ¶ï¼ä¸åè§ä¸å¤æ¡æ²¿ç¨èç¦æ ·å¼ï¼åºè¾¹æ¹ä¸ºåé¨åéçº¿ï¼ä¸ä¸ææ¼æåä¸é¢æ¿
                    searchHistory.visible &&
                      'rounded-b-none border-accent border-b-line bg-surface-raised focus-visible:ring-0'
                  )}
                  aria-label="æç´¢å½±ç"
                  placeholder="搜索影片，或 #BJ / #Yandex 搜标签..."
                  value={query}
                  maxLength={100}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    searchHistory.resetActive();
                  }}
                  onFocus={searchHistory.onFocus}
                  onKeyDown={(e) => searchHistory.onKeyDown(e, pickHistory)}
                  role="combobox"
                  aria-expanded={searchHistory.visible}
                  aria-controls="header-search-history"
                  aria-autocomplete="list"
                  aria-activedescendant={
                    searchHistory.visible && searchHistory.activeIndex >= 0
                      ? `header-search-history-${searchHistory.activeIndex}`
                      : undefined
                  }
                />
                {searchHistory.visible && (
                  <SearchHistoryDropdown
                    id="header-search-history"
                    matches={searchHistory.matches}
                    activeIndex={searchHistory.activeIndex}
                    onPick={pickHistory}
                    onRemove={searchHistory.remove}
                    onClearAll={searchHistory.clearAll}
                  />
                )}
              </div>
            </form>
          )}

          <div className="flex-1 sm:hidden" />

          <nav className="flex items-center gap-1 ml-auto">
            <Link
              href="/bj?tag=Yandex"
              className="px-3 py-1.5 rounded-full text-sm font-semibold bg-accent text-white hover:brightness-110 transition shrink-0"
            >
              Yandex
            </Link>
            <Link
              href="/bj?tag=BJ"
              className="px-3 py-1.5 rounded-full text-sm font-semibold border border-accent text-accent hover:bg-hover transition shrink-0"
            >
              BJ切片
            </Link>
            <HeaderLink href="/about" active={pathname === '/about'}>
              å³äº
            </HeaderLink>
            <ThemeToggle />
            <IconButton label="è§çåå²" onClick={() => setHistoryOpen(true)}>
              <Icon name="clock" />
            </IconButton>
            <IconButton label="ä¸è½½ç®¡ç" onClick={requestShowDownloadManager}>
              <Icon name="download" />
            </IconButton>
            <IconButton label="è®¾ç½®" onClick={() => setSettingsOpen(true)}>
              <Icon name="gear" />
            </IconButton>
          </nav>
        </div>
        <div className="border-t border-line">
          <div className="max-w-6xl mx-auto px-4 py-2 flex gap-2">
            <Link href="/bj?tag=Yandex" style={{background:'#d32f2f',color:'#fff'}} className="flex-1 text-center px-4 py-2.5 rounded-xl text-base font-bold shrink-0">▶ Yandex 视频（1200条）</Link>
            <Link href="/bj?tag=BJ" style={{border:'2px solid #d32f2f',color:'#d32f2f'}} className="flex-1 text-center px-4 py-2.5 rounded-xl text-base font-bold shrink-0">BJ 切片</Link>
          </div>
        </div>
      </header>

      <SourceManagerDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <HistoryPanel open={historyOpen} onClose={() => setHistoryOpen(false)} />
    </>
  );
}

function HeaderLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        'px-2.5 py-1.5 rounded-md text-sm transition-colors',
        active ? 'text-content bg-hover' : 'text-muted hover:text-content'
      )}
    >
      {children}
    </Link>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      className="p-2 rounded-md text-muted hover:text-content hover:bg-hover transition-colors"
      title={label}
      aria-label={label}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
