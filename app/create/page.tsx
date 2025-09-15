'use client'

import { useState } from 'react'
import { FrameHeader } from '@/components/ui/frame-header'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { VideoEditor } from '@/components/editor/video-editor'
import { MediaLibrary } from '@/components/media/media-library'
import { EngagementPromptGenerator } from '@/components/engagement/engagement-prompt-generator'
import { useAuth } from '@/lib/auth'
import Link from 'next/link'

export default function CreatePage() {
  const { user, isAuthenticated } = useAuth()
  const [currentStep, setCurrentStep] = useState<'editor' | 'library' | 'prompts'>('editor')

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg">
        <FrameHeader />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-text-primary mb-4">
            Connect Your Wallet
          </h1>
          <p className="text-text-secondary mb-8">
            Please connect your Base wallet to start creating videos.
          </p>
          <div className="flex justify-center">
            {/* Wallet connection will be handled by FrameHeader */}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <FrameHeader />

      <div className="container mx-auto px-4 py-8">
        {/* Step Navigation */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentStep('editor')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentStep === 'editor'
                  ? 'bg-primary text-text-primary'
                  : 'bg-surface text-text-secondary hover:bg-surface/80'
              }`}
            >
              Video Editor
            </button>
            <button
              onClick={() => setCurrentStep('library')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentStep === 'library'
                  ? 'bg-primary text-text-primary'
                  : 'bg-surface text-text-secondary hover:bg-surface/80'
              }`}
            >
              Media Library
            </button>
            <button
              onClick={() => setCurrentStep('prompts')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentStep === 'prompts'
                  ? 'bg-primary text-text-primary'
                  : 'bg-surface text-text-secondary hover:bg-surface/80'
              }`}
            >
              Engagement Prompts
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Editor Area */}
          <div className="lg:col-span-3">
            {currentStep === 'editor' && <VideoEditor />}
            {currentStep === 'library' && <MediaLibrary />}
            {currentStep === 'prompts' && <EngagementPromptGenerator />}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Project Details
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-text-secondary">Title</label>
                  <input
                    type="text"
                    placeholder="My Awesome Video"
                    className="w-full mt-1 px-3 py-2 bg-surface border border-text-secondary/20 rounded-md text-text-primary"
                  />
                </div>
                <div>
                  <label className="text-sm text-text-secondary">Duration</label>
                  <p className="text-text-primary mt-1">0:30</p>
                </div>
                <div>
                  <label className="text-sm text-text-secondary">Plan</label>
                  <p className="text-text-primary mt-1 capitalize">{user?.planTier}</p>
                </div>
              </div>
            </Card>

            {/* Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Actions
              </h3>
              <div className="space-y-3">
                <Button className="w-full" size="lg">
                  Generate Video ($0.50)
                </Button>
                <Button variant="secondary" className="w-full">
                  Save Draft
                </Button>
                <Button variant="outline" className="w-full">
                  Preview
                </Button>
              </div>
            </Card>

            {/* Tips */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Pro Tips
              </h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>• Use high-quality assets for better results</li>
                <li>• Keep videos under 60 seconds for best engagement</li>
                <li>• Add calls-to-action to boost interaction</li>
                <li>• Test different templates to find your style</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

