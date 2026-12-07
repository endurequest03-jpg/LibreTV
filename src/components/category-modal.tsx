'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '@/lib/client-api';
import type { CategoryResponse, CategoryTarget, SearchResultItem, SourceConfig } from '@/lib/types';
import { resolveSource, useAppStore } from '@/lib/store';
import { VideoCard } from './video-card';
import { EmptyState, ErrorState, LoadingState } from './states';
import { useFocusTrap } from './use-focus-trap';
import { Icon } from './icon';
import { cn } from '@/lib/utils';

/**
 * 分类浏览弹窗：从搜索结果卡片上的分类标签点进来，看该源这个分类下的全部影片。
 *
 * 分类 ID 是每个源各自编号的，所以一次只能看一个源；同一个分类名在多个源里都出现时，
 * 右上角给出源切换（各源用各自的 ID 去查自己的片单）。
 */

export function CategoryModal({
  target,
  onClose,
  onOpenItem,
  obscured = false,
}: {
  target: CategoryTarget | null;
  onClose: () => void;
  onOpenItem: (item: SearchResultItem) => void;
  /** 上层又开了详情弹窗：本层让出焦点与 ESC，保留列表位置不丢 */
  obscured?: boolean;
}) {
  const store = useAppStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [data, setData] = useState<CategoryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const abortRef = useRef<AbortController | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(Boolean(target) && !obscured, panelRef);

  // 打开新分类时回到第一个候选源、第一页
  useEffect(() => {
    setActiveIndex(0);
    setPage(1);
    setData(null);
    setError('');
  }, [target]);

  // 弹窗期间锁定背景滚动
  useEffect(() => {
    if (!target) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [target]);

  // ESC 关闭（详情弹窗压在上面时让给它处理）
  useEffect(() => {
    if (!target || obscured) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [target, obscured, onClose]);

  const candidate = target?.candidates[activeIndex];

  // 拉当前源当前页的片单
  useEffect(() => {
    if (!target || !candidate) return;
    const source = candidate.sourceUrl ? undefined : resolveSource(store, candidate.sourceKey);
    const config: SourceConfig = {
      key: candidate.sourceKey,
      name: candidate.sourceName,
      url: candidate.sourceUrl || source?.url || '',
    };
    if (!config.url) {
      setError('该点播源地址缺失（可能已被删除），请在设置中重新添加');
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setError('');
    api
      .category(config, { typeId: candidate.typeId, typeName: target.typeName, page }, controller.signal)
      .then((res) => setData(res))
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : '获取分类片单失败');
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
    // store 整体变化不应触发重新拉取，只在换源/换页/换分类时请求
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, candidate, page]);

  const switchSource = useCallback((index: number) => {
    setActiveIndex(index);
    setPage(1);
    setData(null);
  }, []);

  if (!target) return null;

  const list = data?.list ?? [];
  const pageCount = data?.pageCount ?? 1;

  return (
    <div
      className="fixed inset-0 z-[55] flex items-start justify-center overflow-y-auto bg-black/80 py-8 px-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="bg-surface-raised rounded-xl w-full max-w-5xl shadow-2xl animate-slide-up outline-none"
        role="dialog"
        aria-modal="true"
        aria-label={`分类 ${target.typeName} 的影片列表`}
      >
        <div className="flex items-start justify-between gap-4 p-5 pb-3 border-b border-line">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-content break-words">
              分类：<span className="text-accent">{target.typeName}</span>
            </h2>
            <p className="text-xs text-faint mt-0.5">
              {candidate?.sourceName ? `${candidate.sourceName} · ` : ''}
              {data ? `第 ${data.page}/${pageCount} 页${data.total != null ? ` · 共 ${data.total} 部` : ''}` : '加载中…'}
            </p>
          </div>
          <button
            className="p-1.5 rounded-md text-muted hover:text-content hover:bg-hover shrink-0"
            onClick={onClose}
            aria-label="关闭"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {/* 同名分类出现在多个源时，可按源切换查看（各源分类编号不同，无法合并） */}
        {target.candidates.length > 1 && (
          <div className="px-5 pt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-faint mr-1">切换源：</span>
            {target.candidates.map((c, i) => (
              <button
                key={c.sourceKey}
                className={cn(
                  'rounded-lg border px-2.5 py-1 text-xs transition-colors cursor-pointer',
                  i === activeIndex
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-line bg-chip text-muted hover:border-accent hover:text-content'
                )}
                onClick={() => switchSource(i)}
              >
                {c.sourceName}
              </button>
            ))}
          </div>
        )}

        <div className="p-5 pt-4">
          {loading && <LoadingState label={`正在从「${candidate?.sourceName ?? ''}」拉取该分类…`} />}

          {!loading && error && <ErrorState message={error} />}

          {!loading && !error && list.length === 0 && (
            <EmptyState
              icon="search"
              title="这个分类下暂时没有影片"
              description="该源这个分类可能是空的，或需要换一个源看看"
              className="!py-12"
            />
          )}

          {!loading && !error && list.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {list.map((item) => (
                <VideoCard
                  key={`${item.sourceKey}_${item.vodId}`}
                  item={item}
                  onClick={() => onOpenItem(item)}
                />
              ))}
            </div>
          )}

          {!loading && !error && pageCount > 1 && (
            <div className="flex items-center justify-center gap-3 mt-4">
              <button
                className="btn-ghost btn-sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                上一页
              </button>
              <span className="text-xs text-faint">
                {page} / {pageCount}
              </span>
              <button
                className="btn-ghost btn-sm"
                disabled={page >= pageCount}
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              >
                下一页
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
