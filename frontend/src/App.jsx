import React, { useState } from 'react';
import Wizard from './Wizard';
import CompilationLoader from './components/CompilationLoader';
import Dashboard from './Dashboard';

const PHASES = {
  WIZARD: 'wizard',
  COMPILING: 'compiling',
  DASHBOARD: 'dashboard',
};

export default function App() {
  const [phase, setPhase] = useState(PHASES.WIZARD);
  const [reportData, setReportData] = useState(null);

  const handleWizardComplete = (formData) => {
    setReportData(formData);
    setPhase(PHASES.COMPILING);
  };

  const handleCompilationDone = () => {
    setPhase(PHASES.DASHBOARD);
  };

  const handleRestart = () => {
    setReportData(null);
    setPhase(PHASES.WIZARD);
  };

  if (phase === PHASES.WIZARD) {
    return <Wizard onComplete={handleWizardComplete} />;
  }
  if (phase === PHASES.COMPILING) {
    return <CompilationLoader onDone={handleCompilationDone} />;
  }
  return <Dashboard formData={reportData} onRestart={handleRestart} />;
}
