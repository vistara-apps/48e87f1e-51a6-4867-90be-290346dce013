'use client'

import { FrameHeader } from '@/components/ui/frame-header'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { VideoTemplateSelector } from '@/components/ui/video-template-selector'
import { MediaLibrary } from '@/components/media/media-library'
import { useState } from 'react'
import Link from 'next/link'

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState<'templates' | 'assets'>('templates')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="min-h-screen bg-bg">
      <FrameHeader />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-4">
            Content Library
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Discover video templates and royalty-free assets to create amazing content
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <Input
                placeholder="Search templates and assets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={activeTab === 'templates' ? 'default' : 'outline'}
                onClick={() => setActiveTab('templates')}
              >
                Templates
              </Button>
              <Button
                variant={activeTab === 'assets' ? 'default' : 'outline'}
                onClick={() => setActiveTab('assets')}
              >
                Assets
              </Button>
            </div>
          </div>
        </Card>

        {/* Content */}
        {activeTab === 'templates' && (
          <div className="space-y-8">
            {/* Featured Templates */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-text-primary">
                  Featured Templates
                </h2>
                <Link href="/create">
                  <Button>Use Template</Button>
                </Link>
              </div>
              <VideoTemplateSelector />
            </section>

            {/* Template Categories */}
            <section>
              <h2 className="text-2xl font-semibold text-text-primary mb-6">
                Browse by Category
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Business', count: 25, color: 'bg-blue-500' },
                  { name: 'Education', count: 18, color: 'bg-green-500' },
                  { name: 'Entertainment', count: 32, color: 'bg-purple-500' },
                  { name: 'Social', count: 15, color: 'bg-pink-500' },
                  { name: 'Product', count: 22, color: 'bg-orange-500' },
                  { name: 'Tutorial', count: 28, color: 'bg-teal-500' },
                  { name: 'Review', count: 16, color: 'bg-red-500' },
                  { name: 'Announcement', count: 12, color: 'bg-indigo-500' },
                ].map(category => (
                  <Card key={category.name} className="p-6 hoverable text-center">
                    <div className={`w-12 h-12 ${category.color} rounded-lg mx-auto mb-4`}></div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {category.name}
                    </h3>
                    <p className="text-text-secondary text-sm mb-4">
                      {category.count} templates
                    </p>
                    <Button variant="outline" size="sm">
                      Browse
                    </Button>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'assets' && <MediaLibrary />}

        {/* Call to Action */}
        <Card className="p-8 text-center mt-12 bg-gradient-to-r from-primary/10 to-accent/10">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Ready to Create Something Amazing?
          </h2>
          <p className="text-text-secondary mb-6 max-w-md mx-auto">
            Start with a template or build from scratch. Everything you need is right here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create">
              <Button size="lg">
                Start Creating
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              Watch Tutorial
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

