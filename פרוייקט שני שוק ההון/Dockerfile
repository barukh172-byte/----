# Stage 1: Build the React frontend
FROM node:20-alpine as frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Setup the Node.js backend
FROM node:20-alpine
WORKDIR /app

# Copy backend dependencies and code
COPY backend/package*.json ./backend/
RUN cd backend && npm install

COPY backend/ ./backend/
RUN cd backend && npm run build

# Copy the built frontend static files to backend to serve them
# We place them in public directory of the backend
COPY --from=frontend-builder /app/frontend/dist ./backend/public

# Expose port and start
EXPOSE 8080
ENV PORT=8080

WORKDIR /app/backend
CMD ["npm", "start"]
