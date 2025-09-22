# Kerala Food & Home Stuff - Supermarket Showcase

A modern Next.js application showcasing the Kerala Food & Home Stuff supermarket with sections for Instagram, WhatsApp, and website integration.

## Features

- 🏪 **Modern Design**: Clean, responsive design with Tailwind CSS
- 📱 **Mobile-First**: Fully responsive across all devices
- 🎨 **Instagram Showcase**: Beautiful grid layout for product highlights
- 💬 **WhatsApp Integration**: Direct contact and ordering through WhatsApp
- 🌐 **Website Features**: Comprehensive product catalog and mobile app showcase
- ⚡ **Next.js 14**: Latest Next.js with App Router
- 🎯 **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section
│   ├── InstagramSection.tsx # Instagram showcase
│   ├── WhatsAppSection.tsx  # WhatsApp business features
│   ├── WebsiteSection.tsx   # Website and app features
│   └── Footer.tsx           # Footer with contact info
├── tailwind.config.js       # Tailwind CSS configuration
├── next.config.js           # Next.js configuration
└── package.json             # Dependencies and scripts
```

## Customization

### Colors
The project uses custom Kerala-themed colors defined in `tailwind.config.js`:
- `kerala-green`: #2E7D32
- `kerala-gold`: #FFB300
- `kerala-red`: #D32F2F

### Content
Update the content in each component file to match your specific business information:
- Contact details in `Footer.tsx`
- WhatsApp number in `WhatsAppSection.tsx`
- Social media links throughout components
- Product information in `InstagramSection.tsx`

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library
- **Font Awesome** - Icons (via CDN)

## License

This project is open source and available under the [MIT License](LICENSE).
