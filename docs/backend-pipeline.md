# 后端与构建数据流

本站主要在构建期处理内容，线上由现有 Nginx 直接提供静态文件和 `/healthz`，没有博客专用的常驻 Node 服务。

构建前由 Shirone 的 `scripts/content/sync.mjs` 把私有内容仓的 `content/`、`data/`、`assets/` 和 `public/` 增量同步到主题的标准路径。`config/` 下的 YAML 由 `scripts/content/config-overlay.mjs` 编译为站点配置。

文章和动态使用 Astro 的内容集合。私人原稿放在内容仓的 `docs/archive/`，位于挂载范围之外。相册的 `info.json` 在构建阶段读取，生成静态站点后由 `scripts/deploy/finalize-dist.mjs` 从公开目录移除。

`src/utils/content-utils.ts` 集中处理文章与动态的草稿策略，文章导航使用独立数据副本。分类与标签以索引查询名称和顺序；统计动态数量时不初始化 Markdown 渲染器。

`deploy/nginx-blog.conf` 负责静态文件、缓存、媒体 Range、真实 404、隐藏文件隔离及请求方法约束。`scripts/deploy/package.mjs` 生成校验范围内的 `health.json`，包含 `status/release/code/content`；健康接口只通过固定 alias 公开这份元数据，不公开整个发布目录。

发布只原子替换 `current` 链接，不重启或 reload Nginx。入口挂载发布父目录，关闭文件句柄缓存，回滚使用相同机制。旧 Node 发布包仍可回滚，激活脚本只补齐由既有 `release.json` 派生的健康旁文件，不改变站点字节。

发布流程只在 `build` 中检查一次静态产物，不在打包时重复扫描；本机不回验刚生成的压缩包哈希。部署仍生成现有服务器需要的校验文件，版本新鲜度只在服务器激活前检查一次。
