# Public Directory

This directory contains static assets that are served as-is at the root URL path.

## Structure

- `images/` - Static images (favicons, robots.txt, etc.)
- `icons/` - Static icon files
- `videos/` - Static video files

## Usage

Files in the `public` folder are accessible via the root URL path.

### Example:
- File: `public/images/logo.png`
- Access: `/images/logo.png` or `<img src="/images/logo.png" />`

### Common Files:
- `favicon.ico` - Browser favicon
- `logo.png` - Main logo
- `robots.txt` - SEO robots file
- `sitemap.xml` - Site map for SEO

## Note:
Files in `public` are NOT processed by Vite and are copied as-is to the build output.

