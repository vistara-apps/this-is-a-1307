import { useState, useRef } from 'react'
import { 
  Play, 
  Pause, 
  Scissors, 
  Share2, 
  TrendingUp, 
  Clock, 
  Eye,
  Plus,
  Download,
  Edit3
} from 'lucide-react'
import toast from 'react-hot-toast'
import VideoPlayer from './VideoPlayer'
import ClipEditor from './ClipEditor'
import StatCard from './StatCard'
import ClipCard from './ClipCard'

export default function Dashboard({ user, clips, setClips, analytics, setAnalytics }) {
  const [activeClip, setActiveClip] = useState(null)
  const [showEditor, setShowEditor] = useState(false)
  const [isLiveStreaming, setIsLiveStreaming] = useState(false)
  const videoRef = useRef(null)

  // Mock live streaming toggle
  const toggleLiveStream = () => {
    setIsLiveStreaming(!isLiveStreaming)
    toast.success(isLiveStreaming ? 'Stream ended' : 'Stream started!')
  }

  // Create new clip from current video position
  const createClip = () => {
    if (!videoRef.current) return

    const currentTime = videoRef.current.getCurrentTime()
    const newClip = {
      clipId: `clip-${Date.now()}`,
      userId: user.userId,
      sourceStreamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      startTime: Math.max(0, currentTime - 15),
      endTime: Math.min(currentTime + 15, videoRef.current.duration || 30),
      title: `Clip ${clips.length + 1}`,
      description: 'Auto-generated clip',
      tags: ['highlight', 'gaming'],
      processedUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      thumbnailUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
      createdAt: new Date().toISOString(),
    }

    setClips(prev => [newClip, ...prev])
    setActiveClip(newClip)
    setShowEditor(true)
    toast.success('Clip created! Opening editor...')
  }

  // AI-generated highlight suggestions
  const aiHighlights = [
    {
      id: 'highlight-1',
      title: 'Epic Boss Fight Victory',
      description: 'High chat activity and audio spike detected',
      timestamp: '2:34:12',
      confidence: 95,
      thumbnailUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
    },
    {
      id: 'highlight-2',
      title: 'Funny Reaction Moment',
      description: 'Laughter and increased viewer engagement',
      timestamp: '1:18:45',
      confidence: 87,
      thumbnailUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
    },
    {
      id: 'highlight-3',
      title: 'Skill Shot Combo',
      description: 'Gameplay excellence detected',
      timestamp: '3:22:01',
      confidence: 92,
      thumbnailUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg',
    },
  ]

  // Handle hotkey for clipping (Ctrl/Cmd + K)
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        createClip()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-heading1 text-text-primary">Dashboard</h1>
          <p className="text-body text-text-secondary mt-1">
            Welcome back, {user.username}! Ready to create some clips?
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLiveStream}
            className={`
              px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2
              ${isLiveStreaming 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-primary hover:bg-primary/80 text-white'
              }
            `}
          >
            {isLiveStreaming ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isLiveStreaming ? 'End Stream' : 'Start Stream'}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Clips"
          value={clips.length}
          icon={<Video className="w-5 h-5" />}
          trend="+12%"
        />
        <StatCard
          title="Total Views"
          value="24.8K"
          icon={<Eye className="w-5 h-5" />}
          trend="+18%"
        />
        <StatCard
          title="Avg. Watch Time"
          value="0:45"
          icon={<Clock className="w-5 h-5" />}
          trend="+5%"
        />
        <StatCard
          title="Engagement Rate"
          value="8.2%"
          icon={<TrendingUp className="w-5 h-5" />}
          trend="+23%"
        />
      </div>

      {/* Live Stream Section */}
      <div className="glass-effect rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-heading2 text-text-primary">Live Stream</h2>
          {isLiveStreaming && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-red-400 font-medium">LIVE</span>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <VideoPlayer
              ref={videoRef}
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              title="Your Live Stream"
              isLive={isLiveStreaming}
            />
            
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={createClip}
                className="flex items-center gap-2 bg-accent hover:bg-accent/80 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                <Scissors className="w-4 h-4" />
                Clip Now (Ctrl+K)
              </button>
              <button className="flex items-center gap-2 bg-surface hover:bg-white/10 text-text-primary px-4 py-2 rounded-lg font-medium transition-colors duration-200 border border-white/10">
                <Share2 className="w-4 h-4" />
                Share Stream
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary">AI Highlights</h3>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {aiHighlights.map((highlight) => (
                <div key={highlight.id} className="bg-surface/50 rounded-lg p-4 border border-white/10">
                  <div className="flex items-start gap-3">
                    <img 
                      src={highlight.thumbnailUrl} 
                      alt={highlight.title}
                      className="w-16 h-12 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-text-primary truncate">
                        {highlight.title}
                      </h4>
                      <p className="text-xs text-text-secondary mt-1">
                        {highlight.description}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-accent">{highlight.timestamp}</span>
                        <span className="text-xs text-green-400">{highlight.confidence}% match</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-full mt-3 bg-primary/20 hover:bg-primary/30 text-primary px-3 py-1 rounded text-xs font-medium transition-colors duration-200">
                    Create Clip
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Clips */}
      <div className="glass-effect rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-heading2 text-text-primary">Recent Clips</h2>
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200">
            <Plus className="w-4 h-4" />
            New Clip
          </button>
        </div>

        {clips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clips.slice(0, 6).map((clip) => (
              <ClipCard
                key={clip.clipId}
                clip={clip}
                onEdit={() => {
                  setActiveClip(clip)
                  setShowEditor(true)
                }}
                onShare={() => toast.success('Sharing options opened!')}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Video className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No clips yet</h3>
            <p className="text-text-secondary mb-6">
              Start streaming and create your first clip with the "Clip Now" button!
            </p>
            <button
              onClick={createClip}
              className="bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              Create Your First Clip
            </button>
          </div>
        )}
      </div>

      {/* Clip Editor Modal */}
      {showEditor && activeClip && (
        <ClipEditor
          clip={activeClip}
          onSave={(updatedClip) => {
            setClips(prev => prev.map(c => 
              c.clipId === updatedClip.clipId ? updatedClip : c
            ))
            setShowEditor(false)
            setActiveClip(null)
            toast.success('Clip saved successfully!')
          }}
          onClose={() => {
            setShowEditor(false)
            setActiveClip(null)
          }}
        />
      )}
    </div>
  )
}