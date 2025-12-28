# Assets Guide for Eyes Optical

This guide explains where to place different types of static assets in the project.

## 📁 Folder Structure

```
frontend/
├── public/                    # Static assets served at root URL
│   ├── images/               # Static images (favicons, etc.)
│   ├── icons/                # Static icons
│   ├── videos/               # Static videos
│   ├── favicon.ico           # Browser favicon
│   └── logo.png              # Main logo (if needed)
│
└── src/
    └── assets/               # Assets processed by Vite
        ├── images/           # Images imported in code
        │   ├── logo.png
        │   ├── hero/
        │   │   ├── hero1.jpg
        │   │   ├── hero2.jpg
        │   │   └── hero3.jpg
        │   └── products/
        │       └── placeholder-glasses.jpg
        ├── icons/            # SVG/icons imported in code
        │   ├── logo.svg
        │   └── custom-icons/
        └── videos/           # Videos imported in code
            └── promo.mp4
```

## 🎯 Where to Put What

### 1. **Public Folder** (`frontend/public/`)
Use for assets that:
- Are referenced via absolute URLs (e.g., `/images/logo.png`)
- Don't need processing by Vite
- Should be accessible without importing
- Are referenced in HTML (like favicon)

**Examples:**
- Favicon (`favicon.ico`)
- Logo used in HTML meta tags
- Static images referenced in CSS via URL
- Robots.txt, sitemap.xml

**Usage:**
```html
<!-- In index.html -->
<link rel="icon" href="/favicon.ico" />

<!-- In components -->
<img src="/images/logo.png" alt="Logo" />
```

### 2. **Assets Folder** (`frontend/src/assets/`)
Use for assets that:
- Are imported in React components
- Need to be processed/optimized by Vite
- Should be bundled with the app
- Need dynamic imports

**Examples:**
- Product images
- Hero carousel images
- Icons used in components
- Videos embedded in components
- Logo imported in React components

**Usage:**
```typescript
// Import images
import logo from '../assets/images/logo.png';
import hero1 from '../assets/images/hero/hero1.jpg';

// Use in component
<img src={logo} alt="Logo" />
```

```typescript
// Import SVG as React component
import { ReactComponent as Logo } from '../assets/icons/logo.svg';

<Logo className="w-32 h-32" />
```

## 📝 Recommended Structure

### For This Project:

```
frontend/
├── public/
│   ├── favicon.ico           # Browser favicon
│   └── images/
│       └── placeholder-glasses.jpg  # Fallback image
│
└── src/
    └── assets/
        ├── images/
        │   ├── logo.png      # Main logo
        │   ├── logo-dark.png # Dark mode logo
        │   └── hero/
        │       ├── hero1.jpg # Hero carousel image 1
        │       ├── hero2.jpg # Hero carousel image 2
        │       └── hero3.jpg # Hero carousel image 3
        └── icons/
            └── logo.svg      # SVG logo version
```

## 🔄 Updating the Code

### For Hero Images (Home Page)
Currently using Unsplash URLs. To use local images:

1. Place images in `src/assets/images/hero/`
2. Update `frontend/src/pages/Home.tsx`:

```typescript
import hero1 from '../assets/images/hero/hero1.jpg';
import hero2 from '../assets/images/hero/hero2.jpg';
import hero3 from '../assets/images/hero/hero3.jpg';

const heroImages = [hero1, hero2, hero3];
```

### For Logo
1. Place logo in `src/assets/images/logo.png`
2. Update `frontend/src/components/layout/Navbar.tsx`:

```typescript
import logo from '../../assets/images/logo.png';

<img src={logo} alt="Eyes Optical" />
```

### For Product Placeholder
1. Place in `public/images/placeholder-glasses.jpg`
2. Already referenced as `/placeholder-glasses.jpg` in code

## 📦 Image Optimization Tips

1. **Use appropriate formats:**
   - JPEG for photos
   - PNG for logos with transparency
   - SVG for icons and simple graphics
   - WebP for modern browsers (Vite can convert)

2. **Optimize images before adding:**
   - Compress JPEG/PNG files
   - Use appropriate dimensions
   - Hero images: 1920x1080px or similar
   - Product images: 800x800px square
   - Logos: 200-400px width

3. **Vite will optimize:**
   - Images imported from `src/assets/` are processed
   - Automatic compression and optimization
   - Better caching and bundling

## 🎨 Quick Setup Commands

Create the folder structure:

```bash
cd frontend

# Create public folders
mkdir -p public/images public/icons public/videos

# Create assets folders
mkdir -p src/assets/images/hero src/assets/images/products src/assets/icons src/assets/videos
```

## ✅ Best Practices

1. **Use `src/assets/` for most images** - Better optimization and bundling
2. **Use `public/` sparingly** - Only for static files that need direct URL access
3. **Keep file names descriptive** - `hero-carousel-1.jpg` not `img1.jpg`
4. **Organize by feature** - Group related images in subfolders
5. **Optimize before committing** - Compress large images

