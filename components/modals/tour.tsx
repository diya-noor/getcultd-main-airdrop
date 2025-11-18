"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useTourStore } from "@/stores/tour";

import {
  MaxRewardsContent,
  ScoringContent,
  StayLegitContent,
  TopGrindersContent,
  WelcomeContent,
  HowItWorksContent,
  WelcomeVisual,
  HowItWorksVisual,
  MaxRewardsVisual,
  ScoringVisual,
  TopGrindersVisual,
  StayLegitVisual,
} from "@/tour/content";
import { Step } from "@/tour/Step";
import { useCallback, useMemo } from "react";

const TOTAL_STEPS = 6;

export function TourModal() {
  const {
    isTourOpen,
    setIsTourOpen,
    tourStep,
    nextStep,
    prevStep,
    setTourStep,
  } = useTourStore();

  const handleClose = useCallback(() => {
    setTourStep(0);
    setIsTourOpen(false);
  }, [setTourStep, setIsTourOpen]);

  const handleComplete = useCallback(() => {
    setIsTourOpen(false);
    setTourStep(0);
    localStorage.setItem("isOnboarded", "true");
  }, [setIsTourOpen, setTourStep]);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        setTourStep(0);
      }
      setIsTourOpen(open);
    },
    [setIsTourOpen, setTourStep],
  );

  const steps = useMemo(
    () => [
      {
        content: () => (
          <Step
            heading={<>Welcome to @GetCULTD GrindFi!</>}
            content={<WelcomeContent />}
            visual={<WelcomeVisual />}
            onNext={nextStep}
            onBack={handleClose}
            backText="Close"
            currentStep={0}
            totalSteps={TOTAL_STEPS}
          />
        ),
      },
      {
        content: () => (
          <Step
            heading={<>🛠️ Grind. Earn. Repeat.</>}
            content={<HowItWorksContent />}
            visual={<HowItWorksVisual />}
            onNext={nextStep}
            onBack={prevStep}
            backText="Back"
            currentStep={1}
            totalSteps={TOTAL_STEPS}
          />
        ),
      },
      {
        content: () => (
          <Step
            heading={<>📈 Grind Smart, Earn More</>}
            content={<MaxRewardsContent />}
            visual={<MaxRewardsVisual />}
            onNext={nextStep}
            onBack={prevStep}
            backText="Back"
            currentStep={2}
            totalSteps={TOTAL_STEPS}
          />
        ),
      },
      {
        content: () => (
          <Step
            heading={<>📊 The GRIND Score Formula</>}
            content={<ScoringContent />}
            visual={<ScoringVisual />}
            onNext={nextStep}
            onBack={prevStep}
            backText="Back"
            currentStep={3}
            totalSteps={TOTAL_STEPS}
          />
        ),
      },
      {
        content: () => (
          <Step
            heading={<>🏆 What the Top Grinders Earn</>}
            content={<TopGrindersContent />}
            visual={<TopGrindersVisual />}
            onNext={nextStep}
            onBack={prevStep}
            backText="Back"
            currentStep={4}
            totalSteps={TOTAL_STEPS}
          />
        ),
      },
      {
        content: () => (
          <Step
            heading={<>🚫 Avoid the Spam Filter</>}
            content={<StayLegitContent />}
            visual={<StayLegitVisual />}
            onNext={handleComplete}
            buttonText="Start Grinding 🚀"
            onBack={prevStep}
            backText="Back"
            currentStep={5}
            totalSteps={TOTAL_STEPS}
          />
        ),
      },
    ],
    [nextStep, prevStep, handleClose, handleComplete],
  );

  return (
    <Dialog open={isTourOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[700px] h-full md:h-auto overflow-x-clip overflow-y-auto md:max-w-[800px]">
        <DialogHeader>
          <DialogTitle />
          <DialogDescription />
        </DialogHeader>
        {steps[tourStep]?.content()}
      </DialogContent>
    </Dialog>
  );
}
