import { Play, Edit3, Share2, MoreVertical } from 'lucide-react'

export default function ClipCard({ clip, onEdit, onShare }) {
  const formatDuration = (start, end) => {
    const duration = end - start
    const minutes = Math.floor(duration / 60)
    const seconds = Math.floor(duration % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="glass-effect rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-200 group">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-black">
        <img 
          src={clip.thumbnailUrl} 
          alt={clip.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200">
            <Play className="w-5 h-5 ml-1" />
          </button>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
          {formatDuration(clip.startTime, clip.endTime)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-sm font-medium text-text-primary line-clamp-2 flex-1">
            {clip.title}
          </h3>
          <button className="text-text-secondary hover:text-text-primary transition-colors duration-200">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-text-secondary line-clamp-2 mb-3">
          {clip.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-text-secondary">
            {formatDate(clip.createdAt)}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onEdit}
              className="text-text-secondary hover:text-primary transition-colors duration-200"
              title="Edit clip"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={onShare}
              className="text-text-secondary hover:text-accent transition-colors duration-200"
              title="Share clip"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tags */}
        {clip.tags && clip.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {clip.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="text-xs bg-primary/20 text-primary px-2 py-1 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}