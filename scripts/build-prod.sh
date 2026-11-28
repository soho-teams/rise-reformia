#!/bin/sh
# Bangun dan push image produksi: sh scripts/build-prod.sh
# Postgres sementara di port 55432 dipakai prerender saat build, lalu dihapus.
set -e
IMAGE=sohodigital/rise-reformia:prod
docker rm -f rise-build-db >/dev/null 2>&1 || true
docker run -d --name rise-build-db -p 55432:5432 \
  -e POSTGRES_USER=rise -e POSTGRES_PASSWORD=rise -e POSTGRES_DB=rise postgres:16-alpine >/dev/null
trap 'docker rm -f rise-build-db >/dev/null' EXIT
until docker exec rise-build-db pg_isready -U rise -d rise >/dev/null 2>&1; do sleep 1; done
docker build --platform linux/amd64 --add-host=host.docker.internal:host-gateway \
  --build-arg DATABASE_URL=postgres://rise:rise@host.docker.internal:55432/rise \
  -t "$IMAGE" .
docker push "$IMAGE"
