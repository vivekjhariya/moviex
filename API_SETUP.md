# API Setup Guide

Is project me free APIs use kiye gaye hain videos aur content ke liye. Aapko sirf API keys add karni hongi.

## 1. TMDB API (Movies & TV Shows)

### Steps:
1. Visit: https://www.themoviedb.org/
2. Sign up karein (free, no credit card)
3. Settings > API section me jayein
4. "Request an API Key" click karein
5. Application type: "Developer" select karein
6. API key copy karein

### Usage:
- Movies aur TV shows ki real data
- Posters, backdrops, ratings
- Completely free, unlimited requests

## 2. YouTube Data API (Videos & Shorts)

### Steps:
1. Visit: https://console.cloud.google.com/
2. New project create karein
3. APIs & Services > Library
4. "YouTube Data API v3" search karein
5. Enable karein
6. APIs & Services > Credentials
7. "Create Credentials" > "API Key"
8. API key copy karein

### Usage:
- YouTube videos aur shorts
- Free tier: 10,000 units per day
- Video thumbnails, views, duration

## Environment Variables Setup

1. Project root me `.env` file banayein
2. Is format me keys add karein:

```
REACT_APP_TMDB_API_KEY=your_actual_tmdb_key_here
REACT_APP_YOUTUBE_API_KEY=your_actual_youtube_key_here
```

3. Docker rebuild karein:
```bash
docker build -t moviflex .
docker run -d -p 5000:5000 --name moviflex-app moviflex
```

## Note

Agar API keys nahi add karein, to demo data automatically use hoga. Lekin real content ke liye API keys zaroori hain.

## API Limits

- **TMDB**: Unlimited (free tier)
- **YouTube**: 10,000 units/day (free tier)

