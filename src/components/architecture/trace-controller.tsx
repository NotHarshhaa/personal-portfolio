import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import type { TraceStep } from '@/data/architectures'
import { Button } from '../ui/button'
import { StepSlider } from '../ui/step-slider'

interface TraceControllerProps {
  activeStep: TraceStep
  totalSteps: number
  currentTraceStep: number
  isAutoPlayingTrace: boolean
  onPrevStep: () => void
  onNextStep: () => void
  onSeekStep: (step: number) => void
  onTogglePlay: () => void
}

export function TraceController({
  activeStep,
  totalSteps,
  currentTraceStep,
  isAutoPlayingTrace,
  onPrevStep,
  onNextStep,
  onSeekStep,
  onTogglePlay
}: TraceControllerProps) {
  return (
    <div className="mx-3 mt-3 rounded-2xl bg-tertiary-container px-5 py-4 text-tertiary-container-foreground [--muted-foreground:currentColor]">
      <div className="flex items-start justify-between gap-4">
        {/* Fixed minimum height keeps the diagram still while the steps play. */}
        <div className="min-h-24 min-w-0 sm:min-h-18">
          <p className="font-medium">
            <span className="text-primary tabular-nums">
              Step {activeStep.step} of {totalSteps}:
            </span>{' '}
            {activeStep.title}
          </p>
          <p className="text-sm text-muted-foreground">{activeStep.action}</p>
          <p className="text-sm text-muted-foreground max-sm:hidden">{activeStep.narrative}</p>
        </div>
        <div className="flex shrink-0">
          <Button
            variant="ghost"
            size="icon-round"
            onClick={onPrevStep}
            disabled={currentTraceStep === 0}
            aria-label="Previous step"
          >
            <SkipBack />
          </Button>
          <Button
            variant="ghost"
            size="icon-round"
            onClick={onTogglePlay}
            aria-label={isAutoPlayingTrace ? 'Pause walkthrough' : 'Play walkthrough'}
            className="text-primary"
          >
            {isAutoPlayingTrace ? <Pause /> : <Play />}
          </Button>
          <Button
            variant="ghost"
            size="icon-round"
            onClick={onNextStep}
            disabled={currentTraceStep === totalSteps - 1}
            aria-label="Next step"
          >
            <SkipForward />
          </Button>
        </div>
      </div>
      <StepSlider
        label="Walkthrough step"
        steps={totalSteps}
        value={currentTraceStep}
        valueText={`Step ${activeStep.step}: ${activeStep.title}`}
        onChange={onSeekStep}
      />
    </div>
  )
}
