'use client'

import { useState, useRef } from 'react'
import { DndProvider, useDrag, useDrop } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TimelineItem } from '@/lib/models/types'
import { formatDuration } from '@/lib/utils'

interface DraggableItemProps {
  item: TimelineItem
  onUpdate: (item: TimelineItem) => void
  onDelete: (id: string) => void
}

function DraggableItem({ item, onUpdate, onDelete }: DraggableItemProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'timeline-item',
    item: { id: item.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }))

  return (
    <div
      ref={drag}
      className={`absolute bg-primary/80 text-text-primary rounded-md p-2 cursor-move transition-all ${
        isDragging ? 'opacity-50 scale-105' : ''
      }`}
      style={{
        left: `${(item.startTime / 30) * 100}%`,
        width: `${(item.duration / 30) * 100}%`,
        top: item.position.y,
      }}
    >
      <div className="text-xs font-medium truncate">
        {item.type === 'text' ? item.text : item.type}
      </div>
      <div className="text-xs opacity-75">
        {formatDuration(item.startTime)} - {formatDuration(item.startTime + item.duration)}
      </div>
      <button
        onClick={() => onDelete(item.id)}
        className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full text-xs flex items-center justify-center"
      >
        ×
      </button>
    </div>
  )
}

export function VideoEditor() {
  const [timelineItems, setTimelineItems] = useState<TimelineItem[]>([])
  const [currentTime, setCurrentTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)

  const addTextItem = () => {
    const newItem: TimelineItem = {
      id: Date.now().toString(),
      type: 'text',
      startTime: currentTime,
      duration: 5,
      text: 'Your text here',
      position: { x: 50, y: 50 },
      size: { width: 200, height: 50 },
    }
    setTimelineItems([...timelineItems, newItem])
  }

  const updateItem = (updatedItem: TimelineItem) => {
    setTimelineItems(items =>
      items.map(item => item.id === updatedItem.id ? updatedItem : item)
    )
  }

  const deleteItem = (id: string) => {
    setTimelineItems(items => items.filter(item => item.id !== id))
  }

  const [, drop] = useDrop(() => ({
    accept: 'timeline-item',
    drop: (item: { id: string }, monitor) => {
      const offset = monitor.getSourceClientOffset()
      if (offset && canvasRef.current) {
        const canvasRect = canvasRef.current.getBoundingClientRect()
        const x = offset.x - canvasRect.left
        const y = offset.y - canvasRect.top

        setTimelineItems(items =>
          items.map(timelineItem =>
            timelineItem.id === item.id
              ? { ...timelineItem, position: { x, y } }
              : timelineItem
          )
        )
      }
    },
  }))

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="space-y-6">
        {/* Canvas */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Video Canvas</h2>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? 'Pause' : 'Play'}
              </Button>
              <Button variant="outline" size="sm" onClick={addTextItem}>
                Add Text
              </Button>
            </div>
          </div>

          <div
            ref={(node) => {
              drop(node)
              canvasRef.current = node
            }}
            className="relative w-full h-96 bg-black rounded-lg overflow-hidden"
            style={{ aspectRatio: '16/9' }}
          >
            {/* Video Preview Area */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-text-secondary text-center">
                <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p>Video preview will appear here</p>
              </div>
            </div>

            {/* Timeline Items */}
            {timelineItems.map(item => (
              <DraggableItem
                key={item.id}
                item={item}
                onUpdate={updateItem}
                onDelete={deleteItem}
              />
            ))}
          </div>

          {/* Timeline */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Timeline</span>
              <span className="text-sm text-text-secondary">
                {formatDuration(currentTime)} / 0:30
              </span>
            </div>

            <div className="timeline-track relative">
              {/* Time markers */}
              <div className="absolute inset-0 flex">
                {Array.from({ length: 31 }, (_, i) => (
                  <div
                    key={i}
                    className="flex-1 border-r border-text-secondary/20 text-xs text-text-secondary text-center"
                  >
                    {i % 5 === 0 && formatDuration(i)}
                  </div>
                ))}
              </div>

              {/* Current time indicator */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-primary z-10"
                style={{ left: `${(currentTime / 30) * 100}%` }}
              />

              {/* Timeline items */}
              {timelineItems.map(item => (
                <div
                  key={item.id}
                  className="absolute top-2 bottom-2 bg-primary/60 rounded cursor-pointer"
                  style={{
                    left: `${(item.startTime / 30) * 100}%`,
                    width: `${(item.duration / 30) * 100}%`,
                  }}
                  onClick={() => setCurrentTime(item.startTime)}
                />
              ))}
            </div>

            {/* Timeline scrubber */}
            <input
              type="range"
              min="0"
              max="30"
              value={currentTime}
              onChange={(e) => setCurrentTime(Number(e.target.value))}
              className="w-full mt-2"
            />
          </div>
        </Card>

        {/* Properties Panel */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Properties
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-text-secondary">Selected Item</label>
              <p className="text-text-primary mt-1">
                {timelineItems.length > 0 ? 'Text Element' : 'None selected'}
              </p>
            </div>

            {timelineItems.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-text-secondary">Start Time</label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    className="w-full mt-1 px-3 py-2 bg-surface border border-text-secondary/20 rounded-md text-text-primary"
                    value={timelineItems[0]?.startTime || 0}
                    onChange={(e) => {
                      const updated = { ...timelineItems[0], startTime: Number(e.target.value) }
                      updateItem(updated)
                    }}
                  />
                </div>
                <div>
                  <label className="text-sm text-text-secondary">Duration</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    className="w-full mt-1 px-3 py-2 bg-surface border border-text-secondary/20 rounded-md text-text-primary"
                    value={timelineItems[0]?.duration || 5}
                    onChange={(e) => {
                      const updated = { ...timelineItems[0], duration: Number(e.target.value) }
                      updateItem(updated)
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </DndProvider>
  )
}

