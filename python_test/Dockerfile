ARG NODE_VERSION=25.8
ARG PYTHON_VERSION=3.12.11

# --- Stage 1: Get Python from Official Image ---
FROM python:${PYTHON_VERSION}-slim-bookworm AS python-base

# --- Stage 2: Builder for Node dependencies ---
FROM node:${NODE_VERSION}-bookworm-slim AS node-base
WORKDIR /usr/app
COPY package*.json ./
# Compilers like make/g++ are only needed if you have native Node modules
RUN apt-get update && apt-get install -y build-essential && rm -rf /var/lib/apt/lists/*
RUN npm install

# --- Stage 3: Final Production Image ---
FROM node:${NODE_VERSION}-bookworm-slim
WORKDIR /usr/app

# 1. Copy Python binaries and libraries from the official Python image
COPY --from=python-base /usr/local /usr/local

# 2. Install runtime dependencies for Python & Nodemon
RUN apt-get update && apt-get install -y --no-install-recommends \
    libssl3 ca-certificates libsqlite3-0 \
    && rm -rf /var/lib/apt/lists/*

# 3. INSTALL PYTHON DEPS (New Step)
# Copy only the requirements file first to save build time
COPY requirements.txt ./
RUN pip install --no-cache-dir jupyter
RUN pip install --no-cache-dir -r requirements.txt

# 4. Fix the 'python' symlink so your package.json script works
RUN ln -sf /usr/local/bin/python3 /usr/bin/python

# 5. Copy app files
COPY --from=node-base /usr/app/node_modules ./node_modules
COPY . .

EXPOSE 3000
