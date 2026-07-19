import React, { useState } from 'react';
import WizardShell from './components/WizardShell';
import { initialFormData } from './data/initialFormData';

import Step01Welcome from './steps/Step01Welcome';
import Step02Company from './steps/Step02Company';
import Step03Goals from './steps/Step03Goals';
import Step04Factory from './steps/Step04Factory';
import Step05Production from './steps/Step05Production';
import Step06Inventory from './steps/Step06Inventory';
import Step07Sales from './steps/Step07Sales';
import Step08Finance from './steps/Step08Finance';
import Step09Labor from './steps/Step09Labor';
import Step10Suppliers from './steps/Step10Suppliers';
import Step11Quality from './steps/Step11Quality';
import Step12FactorsAudit from './steps/Step12FactorsAudit';
import Step13OpportunityCost from './steps/Step13OpportunityCost';
import Step14Problems from './steps/Step14Problems';

const TOTAL_STEPS = 14;

export default function Wizard({ onComplete }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);

  const update = (key, value) => setFormData((prev) => ({ ...prev, [key]: value }));

  const goNext = () => {
    if (step === TOTAL_STEPS) {
      onComplete(formData);
      return;
    }
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };
  const goBack = () => setStep((s) => Math.max(1, s - 1));

  const stepProps = { data: formData, update };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step01Welcome onStart={() => setStep(2)} />;
      case 2:
        return <Step02Company {...stepProps} />;
      case 3:
        return <Step03Goals {...stepProps} />;
      case 4:
        return <Step04Factory {...stepProps} />;
      case 5:
        return <Step05Production {...stepProps} />;
      case 6:
        return <Step06Inventory {...stepProps} />;
      case 7:
        return <Step07Sales {...stepProps} />;
      case 8:
        return <Step08Finance {...stepProps} />;
      case 9:
        return <Step09Labor {...stepProps} />;
      case 10:
        return <Step10Suppliers {...stepProps} />;
      case 11:
        return <Step11Quality {...stepProps} />;
      case 12:
        return <Step12FactorsAudit {...stepProps} />;
      case 13:
        return <Step13OpportunityCost {...stepProps} />;
      case 14:
        return <Step14Problems {...stepProps} />;
      default:
        return null;
    }
  };

  return (
    <WizardShell
      step={step}
      totalSteps={TOTAL_STEPS}
      onBack={goBack}
      onNext={goNext}
      nextLabel={step === TOTAL_STEPS ? 'Generate AI Report' : 'Continue'}
      nextDisabled={false}
    >
      {renderStep()}
    </WizardShell>
  );
}
