# Stage 1: build the React app
FROM node:22-slim AS build
WORKDIR /app/frontend
COPY frontend/ .
RUN npm ci && npm run build

# Stage 2: FastAPI serves the API and the built frontend
FROM python:3.12-slim
WORKDIR /app/backend
COPY backend/ .
RUN pip install --no-cache-dir -r requirements.txt
COPY --from=build /app/frontend/dist /app/frontend/dist

CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"]
