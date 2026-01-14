# 🎬 Moviflex - Netflix Clone

A modern, responsive Netflix-style streaming platform built with React and Docker support.

## 👨‍💻 Developer

**Vivek Vhariya**
- 📧 Email: vivekjhariya241@gmail.com
- 📱 Mobile: +91 6261964512
- 💼 LinkedIn: [linkedin.com/in/vivekjhariya](https://linkedin.com/in/vivekjhariya)

## you can also use dockerHub image to run this image directl
docker pull vjstylose/moviflex:latest 

## ✨ Features

- 🎬 **Multi-page Navigation**: Home, Movies, TV Shows, Shorts, My List
- 🎨 **Modern UI**: Dark theme with purple/blue gradients
- 📱 **Responsive Design**: Works on all devices
- 🚀 **Docker Ready**: Multi-platform support with buildx
- 🎯 **Content Rows**: Multiple content sections on homepage
- 🔗 **Smooth Navigation**: React Router integration

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router DOM
- **Styling**: CSS3 with modern gradients and animations
- **Containerization**: Docker with multi-platform buildx support
- **APIs**: TMDB (Movies/TV), YouTube Data API (Videos)

## 🚀 Getting Started

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Application runs on: `http://localhost:3000`

### 🐳 Docker Deployment

#### Single Platform Build
```bash
# Build the image
docker build -t moviflex .

# Run the container
docker run -p 5000:5000 moviflex
```

#### Multi-Platform Build (Recommended)
```bash
# Create buildx builder
docker buildx create --name multiplatform --use

# Build for multiple platforms
docker buildx build --platform linux/amd64,linux/arm64 -t moviflex:latest .

# Build and load for current platform
docker buildx build --platform linux/amd64 -t moviflex:latest --load .
```

#### Docker Compose
```bash
# Build and run
docker-compose up --build

# Run in background
docker-compose up -d
```

**Production Port**: `5000`

## 📁 Project Structure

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
│   ├── services/
│   │   ├── tmdbApi.js
│   │   └── youtubeApi.js
│   ├── styles/
│   ├── App.js
│   └── index.js
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## 🎯 Pages

- **Home**: Hero section with trending content rows
- **Movies**: Browse movies by categories
- **TV Shows**: Explore TV series and shows
- **Shorts**: Quick video content and clips
- **My List**: Personalized watchlist

## 🔧 API Integration

### TMDB API (Movies & TV Shows)
- **Free Tier**: Unlimited requests
- **Setup**: [TMDB API Settings](https://www.themoviedb.org/settings/api)
- Real movie and TV show data with posters, ratings, descriptions

### YouTube Data API (Videos & Shorts)
- **Free Tier**: 10,000 units/day
- **Setup**: [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
- YouTube videos and shorts with thumbnails, views, duration

### Environment Setup

Create `.env` file in project root:
```env
REACT_APP_TMDB_API_KEY=your_tmdb_key
REACT_APP_YOUTUBE_API_KEY=your_youtube_key
```

Docker build with API keys:
```bash
docker build --build-arg REACT_APP_TMDB_API_KEY=your_key --build-arg REACT_APP_YOUTUBE_API_KEY=your_key -t moviflex .
```

**Note**: Demo data is used automatically if API keys are not provided.

## 🎨 UI Theme

- **Primary Colors**: Dark background with purple/blue gradients
- **Typography**: Modern, clean fonts
- **Layout**: Netflix-inspired card-based design
- **Animations**: Smooth hover effects and transitions
- **Responsive**: Mobile-first approach

## 📄 License

MIT License - Feel free to use this project for learning and development.

---

**Developed with ❤️ by Vivek Vhariya**
