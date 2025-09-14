import { useState } from 'react'
import { X, Scissors, Type, Download, Share2, Save } from 'lucide-react'

export default function ClipEditor({ clip, onSave, onClose }) {
  const [title, setTitle] = useState(clip.title)
  const [description, setDescription] = useState(clip.description)
  const [startTime, setStartTime] = useState(clip.startTime)
  const [endTime, setEndTime] = useState(clip.endTime)
  const [overlayText, setOverlayText] = useState('')
  const [showTextOverlay, setShowTextOverlay] = useState(false)

  const handleSave = () => {
    const updatedClip = {
      ...clip,
      title,
      description,
      startTime,
      endTime,
      updatedAt: new Date().toISOString(),
    }
    onSave(updatedClip)
  }

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-heading2 text-text-primary">Edit Clip</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Video Preview */}
          <div className="relative bg-black rounded-lg overflow-hidden">
            <video
              src={clip.processedUrl}
              className="w-full aspect-video object-cover"
              controls
            />
            
            {/* Text overlay preview */}
            {showTextOverlay && overlayText && (
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-lg">
                {overlayText}
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-primary">Basic Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-bg border border-white/20 rounded-lg px-3 py-2 text-text-primary placeholder-text-secondary focus:border-primary focus:outline-none"
                  placeholder="Enter clip title..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-bg border border-white/20 rounded-lg px-3 py-2 text-text-primary placeholder-text-secondary focus:border-primary focus:outline-none resize-none"
                  placeholder="Describe your clip..."
                />
              </div>

              {/* Timing Controls */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Start Time
                  </label>
                  <input
                    type="number"
                    value={Math.round(startTime)}
                    onChange={(e) => setStartTime(Number(e.target.value))}
                    min="0"
                    className="w-full bg-bg border border-white/20 rounded-lg px-3 py-2 text-text-primary focus:border-primary focus:outline-none"
                  />
                  <span className="text-xs text-text-secondary mt-1">
                    {formatTime(startTime)}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    End Time
                  </label>
                  <input
                    type="number"
                    value={Math.round(endTime)}
                    onChange={(e) => setEndTime(Number(e.target.value))}
                    min={startTime + 1}
                    className="w-full bg-bg border border-white/20 rounded-lg px-3 py-2 text-text-primary focus:border-primary focus:outline-none"
                  />
                  <span className="text-xs text-text-secondary mt-1">
                    {formatTime(endTime)}
                  </span>
                </div>
              </div>
            </div>

            {/* Editing Options */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-primary">Editing Options</h3>
              
              {/* Text Overlay */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="checkbox"
                    id="textOverlay"
                    checked={showTextOverlay}
                    onChange={(e) => setShowTextOverlay(e.target.checked)}
                    className="rounded border-white/20 bg-bg text-primary focus:ring-primary"
                  />
                  <label htmlFor="textOverlay" className="text-sm font-medium text-text-secondary">
                    Add text overlay
                  </label>
                </div>
                {showTextOverlay && (
                  <input
                    type="text"
                    value={overlayText}
                    onChange={(e) => setOverlayText(e.target.value)}
                    className="w-full bg-bg border border-white/20 rounded-lg px-3 py-2 text-text-primary placeholder-text-secondary focus:border-primary focus:outline-none"
                    placeholder="Enter overlay text..."
                  />
                )}
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-text-secondary">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button className="flex items-center gap-2 bg-bg hover:bg-white/5 text-text-primary px-3 py-2 rounded-lg border border-white/20 transition-colors duration-200">
                    <Scissors className="w-4 h-4" />
                    Trim
                  </button>
                  <button className="flex items-center gap-2 bg-bg hover:bg-white/5 text-text-primary px-3 py-2 rounded-lg border border-white/20 transition-colors duration-200">
                    <Type className="w-4 h-4" />
                    Captions
                  </button>
                </div>
              </div>

              {/* Duration Info */}
              <div className="bg-bg/50 rounded-lg p-4 border border-white/10">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-secondary">Duration:</span>
                  <span className="text-text-primary font-medium">
                    {formatTime(endTime - startTime)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm mt-2">
                  <span className="text-text-secondary">File size:</span>
                  <span className="text-text-primary font-medium">~2.4 MB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/10">
            <button
              onClick={handleSave}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              <Save className="w-4 h-4" />
              Save Clip
            </button>
            <button className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/80 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">
              <Download className="w-4 h-4" />
              Download
            </button>
            <button className="flex items-center justify-center gap-2 bg-surface hover:bg-white/10 text-text-primary px-6 py-3 rounded-lg font-medium border border-white/20 transition-colors duration-200">
              <Share2 className="w-4 h-4" />
              Share to Social
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}