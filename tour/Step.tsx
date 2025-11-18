"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type React from "react";

interface StepProps {
  heading: React.ReactNode;
  content: React.ReactNode;
  visual?: React.ReactNode;
  onNext?: () => void;
  buttonText?: string;
  onBack?: () => void;
  backText?: string;
  currentStep: number;
  totalSteps: number;
}

export function Step({
  heading,
  content,
  visual,
  onNext,
  buttonText = "Next",
  onBack,
  backText = "Back",
  currentStep,
  totalSteps,
}: StepProps) {
  return (
    <div className="flex flex-col w-full gap-5">
      {/* Progress Indicator */}
      <div className="flex mb-2" style={{ gap: "12px" }}>
        {Array.from({ length: totalSteps }).map((_, index) => (
          <div
            key={index}
            style={{
              height: "1px",
              flex: 1,
              borderRadius: "8px",
              backgroundColor:
                index <= currentStep ? "#fff" : "rgba(255, 255, 255, 0.3)",
            }}
          />
        ))}
      </div>

      <h2 className="text-2xl font-bold text-white">{heading}</h2>

      <div className={cn("grid gap-6", "grid-cols-1 md:grid-cols-2")}>
        {/* Left side: Content */}
        <div className="flex-1 space-y-4">{content}</div>

        {/* Right side: Visual content */}
        {visual && (
          <div className="flex-1 justify-center flex flex-col">{visual}</div>
        )}
      </div>

      {!onBack && onNext ? (
        <div className="flex justify-end mt-2">
          <Button onClick={onNext} className="flex items-center gap-2">
            {buttonText} {buttonText === "Next" && <ArrowRight size={16} />}
          </Button>
        </div>
      ) : (
        <div className="flex justify-between mt-2">
          {onBack && (
            <Button onClick={onBack} className="flex items-center gap-2">
              {backText === "Back" && <ArrowLeft size={16} />}
              {backText}
            </Button>
          )}
          {onNext && (
            <Button
              onClick={onNext}
              className="ms-auto flex items-center gap-2"
            >
              {buttonText} {buttonText === "Next" && <ArrowRight size={16} />}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
