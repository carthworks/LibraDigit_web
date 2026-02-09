# LibraDigit AI - Modern Fintech Landing Page

A stunning, modern landing page built with **Next.js 16**, **TypeScript**, and **Tailwind CSS** featuring glassmorphism design, frosted glass cards, and premium fintech aesthetics.

## 🎨 Design Features

- **Glassmorphism UI**: Frosted glass cards with backdrop blur effects
- **Dark Gradient Background**: Animated gradient background with floating orbs
- **High Contrast Typography**: Clean, readable text with gradient accents
- **Smooth Animations**: Micro-interactions and hover effects throughout
- **Responsive Design**: Fully optimized for all screen sizes
- **Premium Aesthetics**: Modern fintech-inspired design language

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd landing-page
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3005
   ```

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
landing-page/
├── app/
│   ├── page.tsx          # Main landing page component
│   ├── layout.tsx        # Root layout with metadata
│   └── globals.css       # Global styles with glassmorphism utilities
├── public/
│   └── images/           # Project images
│       ├── libraDigitAI.png
│       ├── digiLibraA!_infographic.png
│       ├── welcome_screen.png
│       └── libradigit_ai_poster2.png
└── package.json
```

## 🎯 Key Sections

1. **Hero Section**: Eye-catching introduction with CTA buttons
2. **Stats Section**: Key metrics in glassmorphic cards
3. **Features Section**: 6 feature cards with icons and descriptions
4. **Solutions Section**: Industry-specific use cases with images
5. **Pricing Section**: 3-tier pricing with highlighted popular plan
6. **Testimonials**: Customer reviews with ratings
7. **CTA Section**: Final call-to-action with gradient background
8. **Footer**: Complete footer with links and branding

## 🛠️ Technologies Used

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **Inter Font**: Modern, clean typography

## 🎨 Glassmorphism Utilities

Custom Tailwind utilities available:

- `.glass`: Basic frosted glass effect
- `.glass-strong`: Enhanced glass with more blur
- `.glass-card`: Subtle glass for cards
- `.gradient-text`: Gradient text effect
- `.gradient-primary`: Primary gradient background
- `.gradient-accent`: Accent gradient background
- `.glow`: Subtle glow effect
- `.glow-strong`: Enhanced glow effect

## 📝 Customization

### Colors

Edit the CSS variables in `app/globals.css`:

```css
:root {
  --background: 220 30% 5%;
  --foreground: 210 40% 98%;
  --primary: 217 91% 60%;
  /* ... */
}
```

### Content

All content is in `app/page.tsx`. Simply edit the text, images, and structure as needed.

### Images

Replace images in `public/images/` with your own assets.

## 🌟 Features Implemented

- ✅ Glassmorphism design system
- ✅ Animated gradient background
- ✅ Responsive navigation with logo
- ✅ Hero section with floating stats
- ✅ Feature cards with hover effects
- ✅ Pricing tiers with popular badge
- ✅ Testimonials with star ratings
- ✅ SEO-optimized metadata
- ✅ Custom scrollbar styling
- ✅ Smooth scroll behavior
- ✅ Premium micro-animations

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Troubleshooting

### Port Already in Use

If port 3005 is in use, edit `package.json`:

```json
"dev": "next dev -p 3006"
```

### Images Not Loading

Ensure images are in `public/images/` directory and paths match in `page.tsx`.

## 📄 License

MIT License - feel free to use this template for your projects!

## 🤝 Credits

Built with ❤️ for LibraDigit AI
Design inspired by modern fintech applications

---

**Need help?** Check the Next.js documentation: https://nextjs.org/docs
