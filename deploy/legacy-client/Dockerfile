FROM node:18.20.8-bookworm
WORKDIR /lab
COPY . .
RUN npm ci --ignore-scripts --engine-strict=false
CMD ["node","deploy/legacy-client/export.mjs"]
