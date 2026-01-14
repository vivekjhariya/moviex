# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Set default values for API keys to prevent build failures
ARG REACT_APP_TMDB_API_KEY=""
ARG REACT_APP_YOUTUBE_API_KEY=""
ENV REACT_APP_TMDB_API_KEY=$REACT_APP_TMDB_API_KEY
ENV REACT_APP_YOUTUBE_API_KEY=$REACT_APP_YOUTUBE_API_KEY

RUN npm run build

# Production stage - minimal
FROM node:20-alpine

WORKDIR /app

# Install only serve globally (no npm needed after this)
RUN npm install -g serve && npm cache clean --force

# Copy only built files
COPY --from=builder /app/build ./build

# Expose port 5000
EXPOSE 5000

# Start the application (serve is globally installed)
CMD ["serve", "-s", "build", "-l", "5000"]
