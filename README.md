# Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- ✨ Smooth animations with Framer Motion
- 🎨 Modern design with Tailwind CSS
- 📱 Fully responsive layout
- ⚡ Fast performance with Vite
- 🔧 TypeScript for type safety
- 🎯 SEO optimized
- 🌙 Dark theme design

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Radix UI + shadcn/ui
- **Build Tool**: Vite
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd portfolio-website
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment to Vercel

### Option 1: Deploy from GitHub

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect the framework and deploy

### Option 2: Deploy with Vercel CLI

1. Install Vercel CLI
```bash
npm i -g vercel
```

2. Deploy
```bash
vercel
```

3. Follow the prompts and your site will be deployed

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   └── ...
├── styles/             # CSS files
│   └── globals.css
├── App.tsx             # Main app component
└── main.tsx           # Entry point
```

## Customization

### Adding Your Own Images

Replace the example images in the `figma:asset` imports with your own images:

1. Add your images to the `public` folder
2. Update the import paths in the components
3. For the hero animation, replace the example image path

### Updating Content

- Edit `HeroSection.tsx` for the main title and tagline
- Update `AboutSection.tsx` with your bio
- Modify `ProjectsSection.tsx` with your projects
- Update social links in `SocialSection.tsx`

### Styling

The project uses Tailwind CSS v4 with custom CSS variables defined in `globals.css`. You can customize colors, fonts, and other design tokens there.

## Performance

- Code splitting with dynamic imports
- Optimized images and assets
- Minimal bundle size
- Fast loading times

## License

MIT License - feel free to use this template for your own portfolio!