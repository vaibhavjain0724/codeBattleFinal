# ── Backend Dockerfile ──────────────────────────────────────────────────────
# Uses node:20 (Debian bookworm) so docker CLI can be installed inside the
# container to spawn ephemeral sandbox runners (Docker-outside-of-Docker).
# ────────────────────────────────────────────────────────────────────────────

FROM node:20-bookworm-slim AS base

# Install docker CLI (we only need the client — the daemon lives on the host)
RUN apt-get update && apt-get install -y --no-install-recommends \
        ca-certificates \
        curl \
        gnupg \
        lsb-release \
    && install -m 0755 -d /etc/apt/keyrings \
    && curl -fsSL https://download.docker.com/linux/debian/gpg \
        | gpg --dearmor -o /etc/apt/keyrings/docker.gpg \
    && chmod a+r /etc/apt/keyrings/docker.gpg \
    && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
        https://download.docker.com/linux/debian $(lsb_release -cs) stable" \
        > /etc/apt/sources.list.d/docker.list \
    && apt-get update \
    && apt-get install -y --no-install-recommends docker-ce-cli \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install dependencies first (layer cache optimisation)
COPY package.json package-lock.json ./
RUN npm ci --only=production

# Copy application source
COPY . .

# Create temp_exec directory for any local fallback writes
RUN mkdir -p temp_exec

EXPOSE 3000

CMD ["node", "server.js"]
