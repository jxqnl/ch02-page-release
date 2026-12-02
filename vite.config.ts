import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages 的项目站点挂载在 /<仓库名>/ 下 (jxqnl.github.io/ch02-page-release/),
  // 所以构建产物的资源路径必须带上 /ch02-page-release/ 前缀, 否则线上会 404。
  base: '/ch02-page-release/',
  plugins: [react()],
})
