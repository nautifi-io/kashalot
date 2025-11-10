# KASHALOT Protocol - Landing Page

![KASHALOT Protocol](https://img.shields.io/badge/KASHALOT-Protocol-red)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-cyan)

Web3 TEE-Enforced Token Burn & Deflationary Infrastructure on Sui Network.

## Overview

KASHALOT Protocol is a revolutionary DeFi infrastructure that leverages Trusted Execution Environments (TEE) to enforce transparent, mandatory token burns and value flows. This landing page showcases the protocol's features, technology stack, and value proposition.

**Deep Value. Absolute Scarcity.**

## Features

- 🎨 **Modern Dark Theme** - Professional dark UI with red accent colors
- 📱 **Fully Responsive** - Optimized for all device sizes
- ⚡ **Performance Optimized** - Built with Next.js 14+ for optimal speed
- 🔗 **Web3 Integration Ready** - Prepared for Sui wallet connection
- 🎭 **Smooth Animations** - Engaging user experience with Tailwind transitions
- 📦 **Component-Based** - Modular and reusable component architecture

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Web3**: @mysten/dapp-kit for Sui integration
- **Icons**: Radix UI Icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nautifi-io/kashalot.git
cd kashalot
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
kashalot/
├── app/                      # Next.js app directory
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/              # React components
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Footer with links
│   ├── Section.tsx          # Reusable section wrapper
│   ├── Card.tsx             # Card components
│   ├── HeroSection.tsx      # Hero/landing section
│   ├── ProblemSolutionSection.tsx
│   ├── CoreValueSection.tsx
│   ├── DualEngineSection.tsx
│   ├── InternalPredationSection.tsx
│   ├── ExternalPredationSection.tsx
│   ├── TechnologyStackSection.tsx
│   ├── WalletProvider.tsx   # Web3 wallet context
│   └── index.ts             # Component exports
├── public/                  # Static assets
├── pages/                   # Design reference pages
└── tailwind.config.ts       # Tailwind configuration
```

## Components

### Layout Components
- **Header**: Sticky navigation with wallet connect button
- **Footer**: Comprehensive footer with links and newsletter signup
- **Section**: Reusable section wrapper with consistent spacing

### Content Sections
- **HeroSection**: Landing section with main value proposition
- **ProblemSolutionSection**: Problem identification and solution
- **CoreValueSection**: Three core pillars of the protocol
- **DualEngineSection**: Dual engine model visualization
- **InternalPredationSection**: Internal deflation mechanism
- **ExternalPredationSection**: RWA integration
- **TechnologyStackSection**: Technology infrastructure

### UI Components
- **Card**: Base card component with hover effects
- **FeatureCard**: Card with icon and numbered features
- **IconCard**: Centered icon card for features
- **NumberedCard**: Numbered list card

## Customization

### Colors

The project uses a custom color scheme defined in `tailwind.config.ts`:

- `kashalot-red`: #DC2626 (Primary accent)
- `kashalot-dark`: #0A0A0A (Background)
- `kashalot-gray`: #1A1A1A (Card backgrounds)
- `kashalot-border`: #2A2A2A (Borders)

### Fonts

The project uses Inter font family from Google Fonts.

## Web3 Integration

The landing page includes a wallet connection infrastructure using React Context. To integrate with actual Sui wallets:

1. Uncomment the wallet integration code in `components/WalletProvider.tsx`
2. Use @mysten/dapp-kit hooks for production wallet connection
3. Configure Sui network settings

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy with one click

### Other Platforms

```bash
npm run build
npm run start
```

## Performance

- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Links

- [GitHub Repository](https://github.com/nautifi-io/kashalot)
- [Sui Network](https://sui.io)
- [Nautilus TEE](https://nautilus.io)

## Acknowledgments

- Built with Next.js and Tailwind CSS
- Icons from Radix UI
- Sui blockchain integration
- Nautilus TEE technology

---

**KASHALOT Protocol** - Deep Value Meets Absolute Scarcity 🐋
