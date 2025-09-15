# VidoCraft Blitz

Generate professional videos in minutes, no studio needed.

## Overview

VidoCraft Blitz is a comprehensive video creation platform built on Base Mini App technology. It provides creators with an intuitive drag-and-drop interface, royalty-free media library, and AI-powered tools to create engaging videos quickly and easily.

## Features

### Core Features
- **Drag-and-Drop Video Customizer**: Intuitive visual editor for assembling videos
- **Royalty-Free Media Library**: Curated collection of stock footage, images, and music
- **Subscriber Engagement Prompts**: AI-generated prompts to boost audience interaction
- **Creator Discovery & Cross-Promotion**: Network with other creators and expand reach

### Technical Features
- Base Mini App integration with wallet connectivity
- Farcaster Frame support for interactive video previews
- Cloudinary integration for media hosting and processing
- AI video generation with RunwayML/Pika Labs
- Micro-transaction and subscription billing with Stripe
- PostgreSQL database with Prisma ORM

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Blockchain**: Base Network, OnchainKit
- **Media**: Cloudinary
- **Payments**: Stripe
- **AI**: RunwayML, Pika Labs APIs
- **Deployment**: Vercel/Netlify

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Base wallet for testing
- API keys for external services

### Installation

1. Clone the repository:
```bash
git clone https://github.com/vistara-apps/48e87f1e-51a6-4867-90be-290346dce013.git
cd vidocraft-blitz
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your API keys
```

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

### Environment Variables

See `.env.example` for required environment variables including:
- Database connection
- JWT secret
- Cloudinary credentials
- OnchainKit API key
- Stripe keys
- AI service API keys

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── create/            # Video creation page
│   ├── library/           # Template and asset library
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── auth/             # Authentication components
│   ├── editor/           # Video editor components
│   ├── media/            # Media library components
│   └── engagement/       # Engagement prompt components
├── lib/                  # Utility libraries
│   ├── models/           # TypeScript types and schemas
│   ├── auth.ts           # Authentication utilities
│   ├── db.ts             # Database connection
│   └── utils.ts          # General utilities
├── prisma/               # Database schema
└── public/               # Static assets
```

## API Documentation

### Authentication
- `POST /api/auth` - Authenticate with Base wallet
- `GET /api/auth` - Get current user info

### Projects
- `GET /api/projects` - List user projects
- `POST /api/projects` - Create new project

### Assets
- `GET /api/assets` - List available assets
- `POST /api/assets` - Upload new asset

### Video Generation
- `POST /api/generate` - Generate video from project

## Business Model

### Pricing Tiers
- **Free**: Limited features, watermark
- **Basic** ($15/month): Unlimited basic generation, premium templates
- **Premium** ($29/month): Advanced features, higher resolution exports

### Micro-transactions
- Video generation: $0.50 per video
- Premium assets: $1-5 per asset
- Advanced effects: $2-10 per use

## Deployment

### Production Checklist
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] Monitoring and analytics set up
- [ ] Payment processing tested
- [ ] AI services integrated and tested

### Vercel Deployment
1. Connect GitHub repository
2. Configure environment variables
3. Set up custom domain
4. Enable preview deployments

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@vidocraftblitz.com or join our Discord community.

## Roadmap

### Phase 1 (Current)
- Basic video editor with drag-and-drop
- Media library integration
- Base wallet authentication
- Farcaster Frame support

### Phase 2 (Next)
- AI video generation
- Advanced editing features
- Creator marketplace
- Mobile app

### Phase 3 (Future)
- Multi-language support
- Team collaboration
- Analytics dashboard
- Enterprise features

