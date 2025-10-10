# NaniteX Mobile Ecommerce

A modern mobile ecommerce platform built with Tailwind CSS.

## Setup Instructions

### 1. Install Tailwind CSS
```bash
npm install -D tailwindcss
```

### 2. Build Production CSS
```bash
# One-time build
npm run build-css

# Or watch for changes during development
npm run watch-css

# Or use the batch file (Windows)
build.bat
```

### 3. File Structure
```
├── index.html
├── login.html
├── create-account.html
├── src/
│   └── input.css          # Tailwind source file
├── dist/
│   └── output.css         # Generated production CSS
├── tailwind.config.js     # Tailwind configuration
└── package.json           # Dependencies and scripts
```

## Production vs Development

- **Development**: Use `npm run watch-css` to automatically rebuild CSS when files change
- **Production**: Use `npm run build-css` to create minified CSS for deployment

## Benefits of This Setup

✅ **Optimized**: Only includes CSS classes you actually use  
✅ **Minified**: Smaller file size for faster loading  
✅ **Version Control**: No dependency on external CDN  
✅ **Security**: No third-party scripts  
✅ **Performance**: Faster page load times  

## Custom Styles

Custom styles are defined in `src/input.css` using Tailwind's `@layer` directive:
- `.shadow-card` - Custom card shadow
- `.shadow-input` - Custom input shadow
- Font family configuration
