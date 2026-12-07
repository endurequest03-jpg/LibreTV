import type { SourceConfig } from './types';

/**
 * 已下线/需换域名的预置源，按 url 精确匹配（忽略末尾斜杠）。
 * 值为 null 表示整条移除；为字符串表示改用该新地址（数据同源，仅域名失效）。
 * 依据：在线上部署环境（Netlify 出口 IP）实际调用 /api/search 与 /api/category 的结果，
 * 与本地网络访问的结论可能不同，故以此处为准。
 */
const RETIRED_SOURCES: Record<string, string | null> = {
  // 量子资源 / 量子备用：两者为同一接口的两个镜像域名，数据完全重复（科幻片同为 1352 部），
  // 且历史上频繁 502，保留会让搜索结果重复、拖慢整体响应
  'http://cj.lziapi.com/api.php/provide/vod': null,
  'https://lzizy1.com/api.php/provide/vod': null,
  // 索尼资源：搜索接口直接返回纯文本「暂不支持搜索」，无法参与聚合搜索
  'https://suoniapi.com/api.php/provide/vod': null,
  // 百度 / 天涯 / 闪电 / 蛋蛋：线上搜索恒为 0 条（失败或 403），只会拖慢搜索
  'https://api.apibdzy.com/api.php/provide/vod': null,
  'https://tyyszy.com/api.php/provide/vod': null,
  'http://sdzyapi.com/api.php/provide/vod': null,
  'https://www.ddmf.net/api.php/provide/vod': null,
  // 360 资源：旧域名已停解析，新域名数据同源（科幻片同为 723 部），直接换域名保留下架
  'https://360zy.com/api.php/provide/vod': 'https://360zyzz.com/api.php/provide/vod',
};

/**
 * 额外补充的预置源：从线上出口实测搜索、分类、详情三条链路均可用的站。
 * 与已有源按 url 去重，已存在则不重复添加。
 */
const EXTRA_SOURCES: Array<Omit<SourceConfig, 'key'>> = [
  { name: '无尽资源', url: 'https://api.wujinapi.com/api.php/provide/vod', isAdult: false },
  { name: '速播资源', url: 'https://subocj.com/api.php/provide/vod', isAdult: false },
  { name: '西瓜资源', url: 'https://caiji.xgzyapi.com/api.php/provide/vod', isAdult: false },
  { name: '爱坤资源', url: 'https://ikunzyapi.com/api.php/provide/vod', isAdult: false },
  { name: '如意资源', url: 'https://cj.rycjapi.com/api.php/provide/vod', isAdult: false },
];

/** 按 RETIRED_SOURCES 移除/换域，再追加 EXTRA_SOURCES 并重新编号 key */
function curateSources(list: SourceConfig[]): SourceConfig[] {
  const kept: Array<Omit<SourceConfig, 'key'>> = [];
  for (const item of list) {
    const mapped = Object.prototype.hasOwnProperty.call(RETIRED_SOURCES, item.url)
      ? RETIRED_SOURCES[item.url]
      : item.url;
    if (mapped === null) continue;
    kept.push(mapped === item.url ? item : { ...item, url: mapped });
  }
  const seen = new Set(kept.map((s) => s.url));
  for (const extra of EXTRA_SOURCES) {
    if (seen.has(extra.url)) continue;
    seen.add(extra.url);
    kept.push({ ...extra });
  }
  return kept.map((item, i) => ({ ...item, key: `env_${i}` }));
}

/**
 * 部署者通过 DEFAULT_SOURCES 环境变量预置的采集站。
 * 格式为 JSON 数组：[{"name":"源名","url":"https://.../api.php/provide/vod","detail":"https://...","isAdult":false}]
 * 解析失败时告警并整体忽略，不影响站点运行。
 */
export function getEnvSources(): SourceConfig[] {
  const raw = process.env.DEFAULT_SOURCES;
  if (!raw || !raw.trim()) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('必须是 JSON 数组');
    const list: SourceConfig[] = parsed.map((item, i) => {
      if (typeof item !== 'object' || item === null) {
        throw new Error(`第 ${i + 1} 项不是对象`);
      }
      const { name, url, detail, isAdult } = item as Record<string, unknown>;
      if (typeof name !== 'string' || !name.trim()) {
        throw new Error(`第 ${i + 1} 项缺少 name`);
      }
      if (typeof url !== 'string' || !/^https?:\/\//.test(url.trim())) {
        throw new Error(`第 ${i + 1} 项的 url 必须以 http:// 或 https:// 开头`);
      }
      return {
        key: `env_${i}`,
        name: name.trim(),
        url: url.trim().replace(/\/+$/, ''),
        detail: typeof detail === 'string' && detail.trim() ? detail.trim() : undefined,
        isAdult: isAdult === true,
      };
    });
    return curateSources(list);
  } catch (err) {
    console.warn('[LibreTV] DEFAULT_SOURCES 解析失败，已忽略：', err instanceof Error ? err.message : err);
    return [];
  }
}
