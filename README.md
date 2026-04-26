# MyNav - 个人书签导航页

一个简洁实用的个人书签导航页，零成本部署到 Cloudflare Pages。

## 功能

- 书签分类管理（添加/编辑/删除分类）
- 书签增删改查
- 关键词搜索
- 右键菜单（编辑/复制链接/删除）
- 导入/导出 JSON 数据
- 本地持久化存储（localStorage）
- 键盘快捷键 `/` 聚焦搜索
- 暗色主题，响应式设计

## 部署方式

### 方式一：Cloudflare Pages（推荐，完全免费）

1. 注册 [Cloudflare](https://cloudflare.com) 账号
2. 将代码推送到 GitHub 仓库
3. 在 Cloudflare Dashboard 中选择 Pages -> Create a project
4. 连接 GitHub 仓库，构建配置：
   - 构建命令：留空
   - 输出目录：`/`（根目录）
5. 部署完成后获得 `xxx.pages.dev` 域名，国内可访问

免费额度：无限带宽、500次构建/月

### 方式二：GitHub Pages（完全免费）

1. 将代码推送到 GitHub 仓库
2. 仓库 Settings -> Pages -> Source 选择 main 分支
3. 访问 `username.github.io/repo-name`

免费额度：100GB 带宽/月、1GB 存储

### 方式三：Vercel（完全免费）

1. 注册 [Vercel](https://vercel.com) 账号
2. Import GitHub 仓库
3. Framework Preset 选择 Other
4. 部署完成

免费额度：100GB 带宽/月

### 方式四：国内对象存储（按量付费，极低成本）

**阿里云 OSS：**
- 新用户 12 个月免费：5GB 存储 + 10GB 流量/月
- 日均 300PV 以内基本零费用

**腾讯云 COS：**
- 新用户：50GB 存储 + 6 个月 10GB CDN 流量
- 配合 CDN 加速，国内访问速度最快

## 本地预览

直接用浏览器打开 `index.html` 即可，或使用任意静态服务器：

```bash
# 使用 Python
python3 -m http.server 8080

# 使用 Node.js
npx serve .
```
