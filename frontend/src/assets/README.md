# Assets Directory

This directory contains static assets that are imported and processed by Vite.

## Structure

- `images/` - Images that are imported in components (logos, product images, etc.)
- `icons/` - Icon files (SVG icons, icon images)
- `videos/` - Video files
- `fonts/` - Custom font files (if any)

## Usage

### Importing Images
```typescript
import logo from '../assets/images/logo.png';
import heroImage from '../assets/images/hero.jpg';

<img src={logo} alt="Logo" />
```

### Importing Icons/SVG
```typescript
import IconSVG from '../assets/icons/icon.svg';

<IconSVG />
```

### Using in CSS
```css
.hero {
  background-image: url('../assets/images/hero.jpg');
}
```

