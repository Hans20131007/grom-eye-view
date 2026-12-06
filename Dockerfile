# 部署用镜像：直接跑预构建产物（dist 已随仓库提交），不现场打包。
# 本地开发用的那版保留在 Dockerfile.dev。
FROM node:24-slim

ENV PUPPETEER_SKIP_DOWNLOAD=1
ENV HOST=0.0.0.0
ENV PORT=8000

WORKDIR /app

COPY package.json package-lock.json ./
# 必须装 devDependencies：vite preview 和 /api 中间件都来自 vite
RUN npm ci --no-audit --no-fund --include=dev

COPY . .

EXPOSE 8000

# PORT 由平台注入（Koyeb/Render 都是），未注入时退到 8000
CMD ["sh", "-lc", "exec npx vite preview --host 0.0.0.0 --port ${PORT:-8000}"]
