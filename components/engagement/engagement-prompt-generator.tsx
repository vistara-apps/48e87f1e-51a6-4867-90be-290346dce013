'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { EngagementPrompt } from '@/lib/models/types'

const engagementPrompts: EngagementPrompt[] = [
  {
    id: '1',
    category: 'Questions',
    prompt: 'What\'s your biggest challenge right now?',
    example: 'Drop a comment below sharing your biggest challenge!',
    tags: ['engagement', 'questions', 'community'],
  },
  {
    id: '2',
    category: 'Polls',
    prompt: 'Quick poll: Yes or No?',
    example: 'Hit like if you agree, comment if you disagree!',
    tags: ['poll', 'interaction', 'quick'],
  },
  {
    id: '3',
    category: 'Calls to Action',
    prompt: 'Tag a friend who needs to see this!',
    example: 'Tag 3 friends who would love this tip! 👇',
    tags: ['cta', 'sharing', 'viral'],
  },
  {
    id: '4',
    category: 'Stories',
    prompt: 'Share your experience in the comments!',
    example: 'What\'s your story? Share below and let\'s connect! 💬',
    tags: ['storytelling', 'personal', 'connection'],
  },
  {
    id: '5',
    category: 'Tips',
    prompt: 'Try this tip and let me know how it works!',
    example: 'Give this a try and tag me in your results! ✨',
    tags: ['tips', 'results', 'follow-up'],
  },
  {
    id: '6',
    category: 'Challenges',
    prompt: 'Take the 30-day challenge!',
    example: 'Join our 30-day challenge! Day 1 starts today! 🔥',
    tags: ['challenge', 'commitment', 'series'],
  },
]

export function EngagementPromptGenerator() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedPrompt, setSelectedPrompt] = useState<EngagementPrompt | null>(null)

  const categories = ['all', ...Array.from(new Set(engagementPrompts.map(p => p.category)))]

  const filteredPrompts = selectedCategory === 'all'
    ? engagementPrompts
    : engagementPrompts.filter(p => p.category === selectedCategory)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">
          Engagement Prompt Generator
        </h2>
        <p className="text-text-secondary">
          Boost your video engagement with proven prompts and calls-to-action
        </p>
      </Card>

      {/* Category Filter */}
      <Card className="p-6">
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>
      </Card>

      {/* Prompts Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredPrompts.map(prompt => (
          <Card key={prompt.id} className="p-6 hoverable">
            <div className="flex items-start justify-between mb-4">
              <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded capitalize">
                {prompt.category}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(prompt.example)}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </Button>
            </div>

            <h3 className="text-lg font-medium text-text-primary mb-2">
              {prompt.prompt}
            </h3>

            <p className="text-text-secondary mb-4">
              {prompt.example}
            </p>

            <div className="flex flex-wrap gap-1 mb-4">
              {prompt.tags.map(tag => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-accent/10 text-accent text-xs rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedPrompt(prompt)}
              className="w-full"
            >
              Use This Prompt
            </Button>
          </Card>
        ))}
      </div>

      {/* Selected Prompt Details */}
      {selectedPrompt && (
        <Card className="p-6 border-primary/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">
              Selected Prompt
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedPrompt(null)}
            >
              ×
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-text-secondary">Category</label>
              <p className="text-text-primary capitalize">{selectedPrompt.category}</p>
            </div>

            <div>
              <label className="text-sm text-text-secondary">Prompt</label>
              <p className="text-text-primary font-medium">{selectedPrompt.prompt}</p>
            </div>

            <div>
              <label className="text-sm text-text-secondary">Example Usage</label>
              <div className="mt-2 p-4 bg-surface rounded-md">
                <p className="text-text-primary">{selectedPrompt.example}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={() => copyToClipboard(selectedPrompt.example)}
                className="flex-1"
              >
                Copy to Clipboard
              </Button>
              <Button
                variant="outline"
                onClick={() => copyToClipboard(selectedPrompt.prompt)}
              >
                Copy Base Prompt
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Engagement Tips
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-text-primary mb-2">Timing Matters</h4>
            <p className="text-sm text-text-secondary">
              Place your call-to-action at the 20-30 second mark when viewers are most engaged.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text-primary mb-2">Be Specific</h4>
            <p className="text-sm text-text-secondary">
              Ask specific questions that encourage detailed responses rather than yes/no answers.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text-primary mb-2">Create Urgency</h4>
            <p className="text-sm text-text-secondary">
              Use time-sensitive language like "Comment within the first hour" to boost immediate engagement.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text-primary mb-2">Follow Up</h4>
            <p className="text-sm text-text-secondary">
              Respond to comments within 24 hours to keep the conversation going.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

