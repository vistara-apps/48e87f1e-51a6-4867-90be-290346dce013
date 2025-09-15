'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Asset } from '@/lib/models/types'
import { useDrag } from 'react-dnd'

interface DraggableAssetProps {
  asset: Asset
}

function DraggableAsset({ asset }: DraggableAssetProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'asset',
    item: { asset },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }))

  return (
    <div
      ref={drag}
      className={`cursor-grab active:cursor-grabbing transition-transform ${
        isDragging ? 'scale-105 opacity-50' : ''
      }`}
    >
      <Card className="overflow-hidden hover:shadow-card transition-shadow">
        <div className="aspect-video bg-surface relative">
          {asset.type === 'video' && (
            <video
              src={asset.url}
              className="w-full h-full object-cover"
              muted
              onMouseEnter={(e) => e.currentTarget.play()}
              onMouseLeave={(e) => e.currentTarget.pause()}
            />
          )}
          {asset.type === 'image' && (
            <img
              src={asset.url}
              alt={asset.tags.join(', ')}
              className="w-full h-full object-cover"
            />
          )}
          {asset.type === 'audio' && (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-8 h-8 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
          )}
          <div className="absolute top-2 right-2">
            <span className="px-2 py-1 bg-black/50 text-text-primary text-xs rounded">
              {asset.type}
            </span>
          </div>
        </div>
        <div className="p-3">
          <div className="flex flex-wrap gap-1 mb-2">
            {asset.tags.slice(0, 3).map(tag => (
              <span
                key={tag}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded"
              >
                {tag}
              </span>
            ))}
          </div>
          {asset.duration && (
            <p className="text-xs text-text-secondary">
              Duration: {Math.floor(asset.duration / 60)}:{(asset.duration % 60).toString().padStart(2, '0')}
            </p>
          )}
        </div>
      </Card>
    </div>
  )
}

export function MediaLibrary() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [filteredAssets, setFilteredAssets] = useState<Asset[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<'all' | 'video' | 'image' | 'audio'>('all')
  const [isLoading, setIsLoading] = useState(true)

  // Mock data - in production, this would come from your API
  useEffect(() => {
    const mockAssets: Asset[] = [
      {
        assetId: '1',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        tags: ['nature', 'bunny', 'animation'],
        createdAt: new Date(),
        duration: 596,
      },
      {
        assetId: '2',
        type: 'image',
        url: 'https://picsum.photos/400/300?random=1',
        tags: ['landscape', 'mountain', 'nature'],
        createdAt: new Date(),
        width: 400,
        height: 300,
      },
      {
        assetId: '3',
        type: 'audio',
        url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
        tags: ['bell', 'notification', 'sound'],
        createdAt: new Date(),
        duration: 3,
      },
      {
        assetId: '4',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        tags: ['animation', 'dream', 'surreal'],
        createdAt: new Date(),
        duration: 654,
      },
      {
        assetId: '5',
        type: 'image',
        url: 'https://picsum.photos/400/300?random=2',
        tags: ['city', 'urban', 'buildings'],
        createdAt: new Date(),
        width: 400,
        height: 300,
      },
      {
        assetId: '6',
        type: 'audio',
        url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
        tags: ['music', 'background', 'ambient'],
        createdAt: new Date(),
        duration: 120,
      },
    ]

    setAssets(mockAssets)
    setFilteredAssets(mockAssets)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    let filtered = assets

    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter(asset => asset.type === selectedType)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(asset =>
        asset.tags.some(tag =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    }

    setFilteredAssets(filtered)
  }, [assets, selectedType, searchQuery])

  if (isLoading) {
    return (
      <Card className="p-8 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-surface rounded w-1/3 mx-auto mb-4"></div>
          <div className="h-4 bg-surface rounded w-1/2 mx-auto mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 bg-surface rounded"></div>
            ))}
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-2">
              Media Library
            </h2>
            <p className="text-text-secondary">
              Drag and drop assets into your video editor
            </p>
          </div>
          <Button variant="outline">
            Upload Asset
          </Button>
        </div>
      </Card>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'video', 'image', 'audio'] as const).map(type => (
              <Button
                key={type}
                variant={selectedType === type ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedType(type)}
                className="capitalize"
              >
                {type}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Asset Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map(asset => (
          <DraggableAsset key={asset.assetId} asset={asset} />
        ))}
      </div>

      {filteredAssets.length === 0 && (
        <Card className="p-8 text-center">
          <svg className="w-16 h-16 mx-auto mb-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-lg font-medium text-text-primary mb-2">
            No assets found
          </h3>
          <p className="text-text-secondary">
            Try adjusting your search or filter criteria
          </p>
        </Card>
      )}

      {/* Usage Tips */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Usage Tips
        </h3>
        <ul className="space-y-2 text-sm text-text-secondary">
          <li>• Drag assets directly into the video editor timeline</li>
          <li>• Use tags to quickly find relevant content</li>
          <li>• All assets are royalty-free for commercial use</li>
          <li>• Videos are optimized for social media platforms</li>
        </ul>
      </Card>
    </div>
  )
}

