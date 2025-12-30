# Moviflex - Netflix Clone

A modern, advanced Netflix-style streaming platform built with React.

## Features

- 🎬 Multiple pages: Home, Movies, TV Shows, Shorts, My List
- 🎨 Advanced UI with purple/blue gradient theme
- 📱 Responsive design
- 🚀 Docker support with multi-platform buildx
- 🧭 Smooth navigation between pages
- 🎯 Multiple content rows on home page

## Tech Stack

- React 18
- React Router DOM
- CSS3 with modern gradients
- Docker with buildx for multi-platform support

## Getting Started

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

### Docker Build (Single Platform)

```bash
# Build the image
docker build -t moviflex .

# Run the container
docker run -p 5000:5000 moviflex
```

### Docker Buildx (Multi-Platform)

```bash
# Create buildx builder (if not exists)
docker buildx create --name multiplatform --use

# Build for multiple platforms
docker buildx build --platform linux/amd64,linux/arm64 -t moviflex:latest .

# Build and push (if you have a registry)
docker buildx build --platform linux/amd64,linux/arm64 -t moviflex:latest --push .

# Build and load for current platform
docker buildx build --platform linux/amd64 -t moviflex:latest --load .
```

### Docker Compose

```bash
# Build and run with docker-compose
docker-compose up --build

# Run in background
docker-compose up -d
```

The app will be available at `http://localhost:5000`

## Project Structure

```
moviflex_docker_project/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── footer/
│   │   ├── home/
│   │   ├── layout/
│   │   └── navbar/
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── MoviesPage.js
│   │   ├── TVShowsPage.js
│   │   ├── ShortsPage.js
│   │   └── MyListPage.js
│   ├── styles/
│   ├── App.js
│   └── index.js
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
└── package.json
```

## Pages

- **Home**: Hero section with multiple content rows
- **Movies**: Browse movies by category
- **TV Shows**: Explore TV series
- **Shorts**: Quick video content
- **My List**: Personalized collection

## Port

The application runs on port **5000** when using Docker.

## API Integration

Is project me free APIs integrate kiye gaye hain:

### TMDB API (Movies & TV Shows)
- **Free**: Unlimited requests
- **Setup**: https://www.themoviedb.org/settings/api
- Real movies aur TV shows data
- Posters, ratings, descriptions

### YouTube Data API (Videos & Shorts)
- **Free Tier**: 10,000 units/day
- **Setup**: https://console.cloud.google.com/apis/credentials
- YouTube videos aur shorts
- Video thumbnails, views, duration

### API Keys Setup

1. `.env` file banayein project root me:
```env
REACT_APP_TMDB_API_KEY=your_tmdb_key
REACT_APP_YOUTUBE_API_KEY=your_youtube_key
```

2. Docker build with API keys:
```bash
docker build --build-arg REACT_APP_TMDB_API_KEY=your_key --build-arg REACT_APP_YOUTUBE_API_KEY=your_key -t moviflex .
```

**Note**: Agar API keys nahi add karein, to demo data automatically use hoga.

Detailed setup guide: See `API_SETUP.md`

## License

MIT

