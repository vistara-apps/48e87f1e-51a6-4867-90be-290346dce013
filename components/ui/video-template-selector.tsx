'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { VideoTemplate } from '@/lib/models/types'
import { useState } from 'react'
import Link from 'next/link'

const templates: VideoTemplate[] = [
  {
    id: '1',
    name: 'Product Showcase',
    description: 'Highlight your product features with smooth transitions and engaging visuals',
    thumbnail: 'https://picsum.photos/400/225?random=1',
    duration: 30,
    category: 'Business',
    tags: ['product', 'showcase', 'business'],
  },
  {
    id: '2',
    name: 'Tutorial Explainer',
    description: 'Step-by-step tutorial with annotations and clear instructions',
    thumbnail: 'https://picsum.photos/400/225?random=2',
    duration: 45,
    category: 'Education',
    tags: ['tutorial', 'education', 'how-to'],
  },
  {
    id: '3',
    name: 'Social Media Story',
    description: 'Vertical format optimized for Instagram and TikTok stories',
    thumbnail: 'https://picsum.photos/400/225?random=3',
    duration: 15,
    category: 'Social',
    tags: ['social', 'story', 'mobile'],
  },
  {
    id: '4',
    name: 'Brand Announcement',
    description: 'Make a big announcement with cinematic effects and music',
    thumbnail: 'https://picsum.photos/400/225?random=4',
    duration: 60,
    category: 'Business',
    tags: ['announcement', 'brand', 'cinematic'],
  },
  {
    id: '5',
    name: 'Review & Testimonial',
    description: 'Customer reviews and testimonials with social proof elements',
    thumbnail: 'https://picsum.photos/400/225?random=5',
    duration: 30,
    category: 'Business',
    tags: ['review', 'testimonial', 'social-proof'],
  },
  {
    id: '6',
    name: 'Quick Tip',
    description: 'Share valuable tips and hacks in a fast-paced, engaging format',
    thumbnail: 'https://picsum.photos/400/225?random=6',
    duration: 20,
    category: 'Education',
    tags: ['tips', 'quick', 'hacks'],
  },
]

export function VideoTemplateSelector() {
  const [selectedTemplate, setSelectedTemplate] = useState<VideoTemplate | null>(null)

  return (
    <div className="space-y-6">
      {/* Template Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map(template => (
          <Card key={template.id} className="overflow-hidden hoverable">
            <div className="aspect-video relative">
              <img
                src={template.thumbnail}
                alt={template.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2">
                <span className="px-2 py-1 bg-black/50 text-text-primary text-xs rounded">
                  {template.duration}s
                </span>
              </div>
              <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                <Button
                  size="sm"
                  onClick={() => setSelectedTemplate(template)}
                >
                  Preview
                </Button>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-text-primary">
                  {template.name}
                </h3>
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                  {template.category}
                </span>
              </div>

              <p className="text-sm text-text-secondary mb-3">
                {template.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-4">
                {template.tags.slice(0, 2).map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-accent/10 text-accent text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link href={`/create?template=${template.id}`}>
                <Button className="w-full" size="sm">
                  Use Template
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-semibold text-text-primary">
                {selectedTemplate.name}
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedTemplate(null)}
              >
                ×
              </Button>
            </div>

            <div className="p-6">
              <div className="aspect-video mb-6">
                <img
                  src={selectedTemplate.thumbnail}
                  alt={selectedTemplate.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Description</h3>
                  <p className="text-text-secondary">{selectedTemplate.description}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-text-secondary">Duration:</span>
                    <span className="ml-2 text-text-primary">{selectedTemplate.duration}s</span>
                  </div>
                  <div>
                    <span className="text-sm text-text-secondary">Category:</span>
                    <span className="ml-2 text-text-primary">{selectedTemplate.category}</span>
                  </div>
                </div>

                <div>
                  <span className="text-sm text-text-secondary">Tags:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedTemplate.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Link href={`/create?template=${selectedTemplate.id}`} className="flex-1">
                  <Button className="w-full">
                    Use This Template
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={() => setSelectedTemplate(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

