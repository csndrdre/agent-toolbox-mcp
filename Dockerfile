FROM node:22-alpine

WORKDIR /app
COPY package.json ./
COPY bin ./bin
COPY src ./src

RUN chmod +x ./bin/agent-toolbox-mcp.mjs
USER node

ENTRYPOINT ["node", "/app/bin/agent-toolbox-mcp.mjs"]
