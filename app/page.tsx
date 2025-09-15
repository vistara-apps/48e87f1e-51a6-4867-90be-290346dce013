import { FrameHeader } from '@/components/ui/frame-header'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg">
      <FrameHeader />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6">
          Generate Professional Videos in Minutes
        </h1>
        <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
          No studio needed. Create engaging videos with our drag-and-drop interface,
          royalty-free media library, and AI-powered tools.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/create">
            <Button size="lg" className="w-full sm:w-auto">
              Start Creating
            </Button>
          </Link>
          <Link href="/library">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              Browse Templates
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card className="p-6 text-center hoverable">
            <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-9 0V1m10 3V1m0 3l1 1v16a2 2 0 01-2 2H6a2 2 0 01-2-2V5l1-1z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Drag-and-Drop Editor
            </h3>
            <p className="text-text-secondary text-sm">
              Intuitive visual editor for assembling videos without coding experience
            </p>
          </Card>

          <Card className="p-6 text-center hoverable">
            <div className="w-12 h-12 bg-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Royalty-Free Library
            </h3>
            <p className="text-text-secondary text-sm">
              Access curated collection of stock footage, images, and background music
            </p>
          </Card>

          <Card className="p-6 text-center hoverable">
            <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              AI-Powered Generation
            </h3>
            <p className="text-text-secondary text-sm">
              Automated video creation with intelligent asset selection and editing
            </p>
          </Card>

          <Card className="p-6 text-center hoverable">
            <div className="w-12 h-12 bg-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Creator Community
            </h3>
            <p className="text-text-secondary text-sm">
              Discover other creators and build cross-promotion opportunities
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-surface py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Ready to Create Amazing Videos?
          </h2>
          <p className="text-text-secondary mb-8 max-w-md mx-auto">
            Join thousands of creators who are already using VidoCraft Blitz to grow their audience.
          </p>
          <Link href="/create">
            <Button size="lg">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

