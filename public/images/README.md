# Images Folder

This folder contains images for your portfolio.

## Folder Structure

- **`profile/`** - Store your profile pictures and personal photos here
- **`projects/`** - Store screenshots and images of your projects here

## How to Use Images

### Option 1: Using images from the public folder (Recommended for portfolio data)

1. Add your image to the appropriate folder (e.g., `public/images/projects/my-project.jpg`)
2. Reference it in `src/data/portfolioData.js` using the path from the public folder:

```javascript
{
  title: 'My Project',
  image: '/images/projects/my-project.jpg',  // Path starts with /
  ...
}
```

### Option 2: Importing images in components

1. Add your image to `src/assets/images/`
2. Import it in your component:

```javascript
import myImage from '../assets/images/my-image.jpg';

// Then use it:
<img src={myImage} alt="Description" />
```

## Recommended Image Sizes

- **Profile Photo**: 400x400px (square)
- **Project Images**: 600x400px (3:2 aspect ratio)
- **About Page Image**: 500x500px (square)

## Supported Formats

- JPG/JPEG
- PNG
- WebP (for better performance)
- SVG (for icons and logos)
