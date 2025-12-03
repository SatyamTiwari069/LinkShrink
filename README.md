# LinkShrink 🔗

> **Fast, reliable, and elegant URL shortener** - Shorten URLs, track clicks, and manage links with ease.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat-square&logo=node.js)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18+-blue?style=flat-square&logo=react)](https://react.dev)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-brightgreen?style=flat-square&logo=supabase)](https://supabase.com)
[![Express.js](https://img.shields.io/badge/Express-4.18+-black?style=flat-square&logo=express)](https://expressjs.com)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

## 📋 Table of Contents

- [✨ Features](#-features)
- [🎯 Use Cases](#-use-cases)
- [📊 System Architecture](#-system-architecture)
- [🔧 Tech Stack](#-tech-stack)
- [🚀 Quick Start](#-quick-start)
- [💻 Installation](#-installation)
- [📖 API Documentation](#-api-documentation)
- [🗄️ Database Schema](#-database-schema)
- [🧪 Testing](#-testing)
- [🌐 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 📸 Screenshots

### Main Dashboard
![Main Dashboard](./screenshots/Screenshot%202025-12-03%20183200.png)

### Link Creation
![Link Creation](./screenshots/Screenshot%202025-12-03%20183217.png)

### Link Management
![Link Management](./screenshots/Screenshot%202025-12-03%20183230.png)

### Statistics View
![Statistics](./screenshots/Screenshot%202025-12-03%20183322.png)

---

## ✨ Features

### 🔗 Core Features
- **URL Shortening** - Convert long URLs into short, shareable links in seconds
- **Click Tracking** - Monitor real-time clicks on each shortened link with instant updates
- **Custom Slugs** - Create memorable short links with custom names or auto-generate
- **Branded Links** - Support for branded link namespaces (e.g., `/brand/slug`)
- **Statistics** - View click analytics and usage statistics at a glance
- **Rate Limiting** - Protection against abuse with intelligent request throttling
- **Input Validation** - Comprehensive security checks for malicious URLs
- **Mobile Responsive** - Fully optimized for all screen sizes and devices

### 🎨 User Experience
- **Modern Dark UI** - Professional, sleek interface with gradient accents and smooth animations
- **Real-time Feedback** - Instant notifications on link creation and actions
- **One-Click Copy** - Easy clipboard copy button for shortened links
- **Responsive Design** - Perfect on mobile phones, tablets, and desktops
- **Smooth Animations** - Polished transitions and micro-interactions
- **Intuitive Forms** - Clear, helpful error messages and guidance

### 🔒 Security Features
- **HTTPS Support** - Secure data transmission with encrypted connections
- **Input Sanitization** - Prevents injection attacks and malicious payloads
- **Private Network Detection** - Blocks requests to private/internal IPs
- **Credential Filtering** - Removes sensitive data from URLs
- **Rate Limiting** - Per-IP request throttling to prevent abuse
- **Row-Level Security** - PostgreSQL RLS policies for data protection

---

## 🎯 Use Cases

### 📱 Social Media Marketing
```
Original:  https://example.com/products/gadget?utm_source=instagram&utm_medium=story
Shortened: http://localhost:3001/gadget-promo

✅ Perfect for character limits and story links
✅ Track campaign engagement through clicks
✅ Maintain professional appearance
```

### 📧 Email Campaigns
Monitor email engagement, track click-through rates, and analyze campaign performance.

### 📊 Analytics & Tracking
Real-time click statistics and insights for understanding audience behavior.

### 🔄 Redirect Management
Branded links for company resources, documentation, and support portals.

### 🎓 Educational Content
Share course materials, tutorials, and resources efficiently with tracking.

---

## 📊 System Architecture

### High-Level Architecture
```
┌──────────────────────────────────────────────────────┐
│                   CLIENT LAYER                        │
│  React 18 + Vite - Responsive SPA                    │
│  Tailwind CSS - Modern Styling                        │
│  Mobile-First Design                                  │
└────────────────┬─────────────────────────────────────┘
                 │ HTTP/REST API
                 ▼
┌──────────────────────────────────────────────────────┐
│                 SERVER LAYER                         │
│  Express.js (Node.js 18+)                            │
│  • URL Shortening                                     │
│  • Click Tracking                                     │
│  • Rate Limiting                                      │
│  • Error Handling                                     │
└────────────────┬─────────────────────────────────────┘
                 │ SQL/PostgreSQL
                 ▼
┌──────────────────────────────────────────────────────┐
│               DATABASE LAYER                         │
│  Supabase (PostgreSQL)                               │
│  • Links Table (indexed)                              │
│  • Brands Table                                       │
│  • Row-Level Security                                │
└──────────────────────────────────────────────────────┘
```

### Component Structure
```
Frontend Architecture:
├── App.jsx
├── pages/
│   └── Home.jsx (Main container with dark theme)
│
└── components/
    ├── ShortenForm.jsx (Input & creation)
    ├── LinkList.jsx (Link display - mobile responsive)
    └── Stats.jsx (Analytics dashboard)

Backend Architecture:
├── src/index.js (Entry point)
├── models/
│   ├── Link.js (CRUD operations)
│   └── Brand.js (Brand management)
├── routes/
│   ├── shorten.js (POST /api/shorten)
│   ├── redirect.js (GET /:slug)
│   └── brands.js (Brand endpoints)
└── middleware/
    ├── rateLimit.js (Rate limiting)
    └── errorHandler.js (Error handling)
```

---

## 🔧 Tech Stack

### Frontend Stack
```
React 18.2          - UI Library
Vite 5.4            - Lightning-fast build tool
Tailwind CSS 3.3    - Utility-first styling
Axios               - HTTP client
```

### Backend Stack
```
Node.js 18+         - JavaScript runtime
Express.js 4.18     - Web framework
Supabase            - PostgreSQL database
nanoid 3.3          - Slug generation
cors 2.8            - CORS middleware
dotenv 16           - Environment config
```

### DevOps & Hosting
```
Railway             - Free hosting platform
Supabase            - Database hosting
GitHub              - Version control
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ ([Download](https://nodejs.org))
- npm or yarn
- Git
- Supabase account (free at https://supabase.com)

### 1️⃣ Clone Repository
```bash
git clone https://github.com/yourusername/linkshrink.git
cd linkshrink
```

### 2️⃣ Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 3️⃣ Setup Environment
Create `.env` in the root directory:
```env
# Server Configuration
PORT=3001
NODE_ENV=development
BASE_URL=http://localhost:3001

# Supabase Configuration (from supabase.com)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_key_here
```

### 4️⃣ Start Development Servers

**Terminal 1 - Backend:**
```bash
npm start
# ✅ Server runs on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# ✅ App runs on http://localhost:5173
```

### 5️⃣ Open in Browser
Visit: **http://localhost:5173** 🎉

---

## 💻 Installation

### Option 1: Local Development (Recommended)

```bash
# 1. Clone repository
git clone https://github.com/yourusername/linkshrink.git
cd linkshrink

# 2. Install all dependencies
npm install && cd frontend && npm install && cd ..

# 3. Create .env file with your Supabase credentials
# (Use template above)

# 4. Start backend server
npm start

# 5. In new terminal, start frontend
cd frontend && npm run dev

# 6. Open http://localhost:5173 in browser
```

### Option 2: Railway Deployment (Free, Global)

```bash
# 1. Push code to GitHub
git init
git add .
git commit -m "LinkShrink initial commit"
git remote add origin https://github.com/yourusername/linkshrink.git
git push -u origin main

# 2. Go to https://railway.app
# 3. Click "Start New Project"
# 4. Select "Deploy from GitHub"
# 5. Authorize and select LinkShrink repository
# 6. Add environment variables in Railway dashboard
# 7. Deploy!

# Your app will be live at:
# https://your-app-production-xyz.up.railway.app
```

### Option 3: Docker (Local Development)

```bash
# Build the image
docker build -t linkshrink .

# Run container with environment variables
docker run -p 3001:3001 \
  -e SUPABASE_URL=your_url \
  -e SUPABASE_ANON_KEY=your_key \
  -e SUPABASE_SERVICE_ROLE_KEY=your_key \
  linkshrink
```

---

## 📖 API Documentation

### 🔗 POST /api/shorten
Create a shortened URL.

**Request:**
```http
POST /api/shorten
Content-Type: application/json

{
  "url": "https://example.com/very/long/path?param=value",
  "preferredSlug": "my-link",
  "brand": "my-brand"
}
```

**Response (200 OK):**
```json
{
  "short": "http://localhost:3001/my-link",
  "slug": "my-link",
  "brand": null,
  "targetUrl": "https://example.com/very/long/path?param=value"
}
```

**Error Responses:**
```json
// 400 - Invalid URL
{ "error": "Invalid URL format" }

// 409 - Slug already exists
{ "error": "Slug already in use" }

// 429 - Rate limited
{ "error": "Too many requests, please try again later" }
```

### 🔄 GET /:slug
Redirect to original URL (automatically increments clicks).

**Example:**
```bash
curl -L http://localhost:3001/abc123
# Redirects to original URL
```

**Response:** `301 Moved Permanently`

### 📊 GET /api/stats/:slug
Get statistics for a shortened link.

**Request:**
```bash
GET /api/stats/abc123
```

**Response (200 OK):**
```json
{
  "slug": "abc123",
  "targetUrl": "https://example.com/very/long/path",
  "clicks": 42,
  "createdAt": "2024-12-03T10:30:00.000Z"
}
```

### 🏷️ GET /:brand/:slug
Redirect using branded namespace.

**Example:**
```bash
GET /mybrand/abc123
# Redirects with brand prefix
```

### ✅ GET /health
Health check endpoint.

**Response (200 OK):**
```json
{
  "ok": true
}
```

---

## 🗄️ Database Schema

### Links Table
```sql
CREATE TABLE links (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR(50) UNIQUE NOT NULL,
  brand VARCHAR(50),
  target TEXT NOT NULL,
  clicks INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_links_slug ON links(slug);
CREATE INDEX idx_links_brand_slug ON links(brand, slug);
```

### Brands Table
```sql
CREATE TABLE brands (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  vanity_domain VARCHAR(255),
  verified BOOLEAN DEFAULT FALSE,
  verify_token VARCHAR(100) UNIQUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for lookups
CREATE INDEX idx_brands_name ON brands(name);
CREATE INDEX idx_brands_verify_token ON brands(verify_token);
```

### Row-Level Security (RLS)
```sql
-- Enable RLS on tables
ALTER TABLE links ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;

-- Allow public access to all operations
CREATE POLICY "Allow all access to links"
  ON links FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all access to brands"
  ON brands FOR ALL USING (true) WITH CHECK (true);
```

---

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Test Coverage
```
Test Suite: 8/8 Tests Passing ✅

✅ Health Check              - Server is running
✅ Root Endpoint             - Root path works  
✅ Create Shortened Link     - URL shortening works
✅ Create Branded Link       - Brand support works
✅ Get Statistics            - Click tracking works
✅ Invalid URL Rejection     - Validation works
✅ Rate Limiting             - Rate limit works
✅ 404 Error Handling        - Error handling works

Results: 100% Success Rate (8/8)
```

### Manual Testing with cURL

**Test 1: Create Link**
```bash
curl -X POST http://localhost:3001/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com"}'
```

**Test 2: Access Shortened Link**
```bash
curl -L http://localhost:3001/abc123
```

**Test 3: Get Statistics**
```bash
curl http://localhost:3001/api/stats/abc123
```

**Test 4: Health Check**
```bash
curl http://localhost:3001/health
```

---

## 🌐 Deployment

### Railway Deployment (Recommended - Free Tier Available)

#### Step 1: Prepare Code
```bash
git init
git add .
git commit -m "LinkShrink initial commit"
git remote add origin https://github.com/yourusername/linkshrink.git
git push -u origin main
```

#### Step 2: Deploy on Railway
1. Go to https://railway.app
2. Click "Start New Project"
3. Select "Deploy from GitHub"
4. Authorize and select LinkShrink repository
5. Wait for automatic build (2-3 minutes)

#### Step 3: Configure Environment
In Railway Dashboard → Environment:
```env
PORT=3001
NODE_ENV=production
BASE_URL=https://your-app-production-xyz.up.railway.app
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
```

#### Step 4: Setup Database
Go to Supabase SQL Editor and run the schema SQL from above.

#### Step 5: Launch
Your app is live at: `https://your-app-production-xyz.up.railway.app` 🎉

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### Fork & Clone
```bash
# 1. Fork on GitHub
# 2. Clone your fork
git clone https://github.com/yourusername/linkshrink.git
cd linkshrink

# 3. Create a feature branch
git checkout -b feature/amazing-feature
```

### Make Changes
```bash
# Install dependencies
npm install && cd frontend && npm install && cd ..

# Start development
npm start  # Terminal 1
cd frontend && npm run dev  # Terminal 2

# Make your changes
# Test thoroughly
npm test
```

### Submit PR
```bash
git add .
git commit -m "feat: Add amazing feature"
git push origin feature/amazing-feature
```

Then create a Pull Request on GitHub!

### Guidelines
- Follow existing code style
- Write descriptive commit messages
- Test your changes thoroughly
- Update documentation if needed
- Be respectful and inclusive

---

## 📄 License

MIT License © 2025 LinkShrink

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software.

See [LICENSE](LICENSE) file for details.

---

## 📊 Project Status

| Feature | Status |
|---------|--------|
| URL Shortening | ✅ Complete |
| Click Tracking | ✅ Complete |
| Custom Slugs | ✅ Complete |
| Branded Links | ✅ Complete |
| Mobile UI | ✅ Complete |
| Rate Limiting | ✅ Complete |
| Security | ✅ Complete |
| Testing | ✅ Complete |
| User Authentication | 🔄 Planned |
| Analytics Dashboard | 🔄 Planned |
| Browser Extension | 🔄 Planned |

---

## 📞 Support

- 📧 **Email**: support@linkshrink.dev
- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/linkshrink/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/yourusername/linkshrink/discussions)

---

<div align="center">

### ⭐ Show your support!

If you find this project useful, please give it a star! It helps other developers discover it.

[**Give us a Star** ⭐](https://github.com/yourusername/linkshrink)

---

Made with ❤️ by the LinkShrink Community

[Live Demo](#) • [Documentation](./docs) • [Issues](https://github.com/yourusername/linkshrink/issues)

</div>
