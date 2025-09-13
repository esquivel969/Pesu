
'use client';

import { useState } from 'react';
import { Progress } from '@/components/ui/progress';
import Step1PersonalData from './steps/step1-personal-data';
import Step2DocumentPhoto from './steps/step2-document-photo';
import Step3FacialVerification from './steps/step3-facial-verification';
import Step4FacialPhoto from './steps/step4-facial-photo';
import Step5Completion from './steps/step5-completion';

const TOTAL_STEPS = 5;

export default function VerificationForm() {
  const [currentStep, setCurrentStep] = useState(1);
  
  const progressValue = (currentStep / TOTAL_STEPS) * 100;

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8 px-4 md:px-0">
        <Progress value={progressValue} className="w-full h-2" />
        <p className="text-sm text-center mt-2 text-white/80">Paso {currentStep} de {TOTAL_STEPS}</p>
      </div>
      
      {currentStep === 1 && <Step1PersonalData onNext={handleNext} />}
      {currentStep === 2 && <Step2DocumentPhoto onNext={handleNext} onBack={handleBack} />}
      {currentStep === 3 && <Step3FacialVerification onNext={handleNext} onBack={handleBack} />}
      {currentStep === 4 && <Step4FacialPhoto onNext={handleNext} onBack={handleBack} />}
      {currentStep === 5 && <Step5Completion />}

    </div>
  );
}
