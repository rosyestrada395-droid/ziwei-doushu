/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  // GitHub Pages 静态导出：构建后生成 out/ 目录，由 Actions 发布到 Pages
  output: 'export',
  // 项目站地址形如 https://<user>.github.io/<repo>/，basePath 与仓库名一致
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  transpilePackages: ['lunar-javascript'],
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;