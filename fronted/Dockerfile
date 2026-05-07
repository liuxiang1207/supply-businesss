FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
# Use legacy-peer-deps and verbose flags to make npm install errors visible in build logs
RUN npm install --no-audit --no-fund --legacy-peer-deps

COPY . .

EXPOSE 5173

CMD ["npm", "run", "start"]