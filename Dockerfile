# syntax=docker/dockerfile:1
FROM node:24.13.0-bookworm-slim@sha256:4660b1ca8b28d6d1906fd644abe34b2ed81d15434d26d845ef0aced307cf4b6f AS builder
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY index.html tsconfig.json vite.config.ts ./
COPY src ./src
COPY public ./public
ARG BUILD_VERSION=phase-01
ENV VITE_BUILD_VERSION=$BUILD_VERSION
RUN npm run build

FROM nginxinc/nginx-unprivileged:1.29.4-alpine@sha256:a6c4f61f456b85b8fdf7ec7ab28cc3e299440e6fb4a9dea520e5fd8fd440025e AS runtime
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY nginx/headers.conf /etc/nginx/headers.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 8080
