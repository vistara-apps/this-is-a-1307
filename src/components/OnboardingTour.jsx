import { useState } from 'react'
import { X, ArrowRight, ArrowLeft, Check } from 'lucide-react'

export default function OnboardingTour({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      title: 'Welcome to StreamClip Pro!',
      description: 'Create amazing clips from your live streams with AI-powered assistance.',
      action: 'Get Started',
    },
    {
      title: 'Live Clipping Made Easy',
      description: 'Use Ctrl+K or click "Clip Now" to capture moments instantly during your stream.',
      action: 'Next',
    },
    {
      title: 'AI Highlights Detection',
      description: 'Our AI analyzes your streams and suggests the best moments to clip automatically.',
      action: 'Next',
    },
    {
      title: 'Quick Editor',
      description: 'Trim, add text overlays, and polish your clips with our built-in editor.',
      action: 'Next',
    },
    {
      title: 'Social Media Automation',
      description: 'Schedule and auto-post your clips to Twitter, TikTok, and YouTube Shorts.',
      action: 'Next',
    },
    {
      title: "You're All Set!",
      description: 'Start streaming and create your first clip. We\'ll guide you along the way.',
      action: 'Start Creating',
    },
  ]

  const currentStepData = steps[currentStep]
  const isLastStep = currentStep === steps.length - 1

  const handleNext = () => {
    if (isLastStep) {
      onComplete()
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    onComplete()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl w-full max-w-md p-6 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
              <span className="text-primary font-semibold text-sm">
                {currentStep + 1}
              </span>
            </div>
            <span className="text-sm text-text-secondary">
              {currentStep + 1} of {steps.length}
            </span>
          </div>
          <button
            onClick={handleSkip}
            className="text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-bg rounded-full mb-6">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>

        {/* Content */}
        <div className="text-center mb-8">
          <h2 className="text-heading2 text-text-primary mb-3">
            {currentStepData.title}
          </h2>
          <p className="text-body text-text-secondary">
            {currentStepData.description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSkip}
              className="text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              Skip tour
            </button>
            <button
              onClick={handleNext}
              className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              {isLastStep ? (
                <>
                  <Check className="w-4 h-4" />
                  {currentStepData.action}
                </>
              ) : (
                <>
                  {currentStepData.action}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tips */}
        {currentStep === 1 && (
          <div className="mt-6 p-4 bg-accent/10 border border-accent/30 rounded-lg">
            <p className="text-sm text-accent">
              💡 Pro tip: You can also use hotkeys while streaming for instant clipping!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}