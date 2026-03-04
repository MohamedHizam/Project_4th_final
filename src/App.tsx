import React, { useState } from 'react';
import { LandingPage } from './pages/LandingPage';
import { AssessmentWizard } from './pages/AssessmentWizard';
import { PredictionResults } from './pages/PredictionResults';
type PageType = 'landing' | 'assessment' | 'results';
export interface FormData {
  academic: {
    finalDegreeGPA: number;
    thirdYearGPA: number;
    yearOfGraduation: number;
  };
  technical: {
    writingPrograms: number;
    programmingFundamentals: number;
    debuggingAbility: number;
    buildCompleteApp: number;
    learnNewTech: number;
  };
  practical: {
    projectsCompleted: number;
    highestProjectLevel: string;
    ictWorkExperience: string;
  };
  professional: {
    certifications: number;
    cvPortfolioReadiness: number;
    linkedinAvailable: string;
    githubAvailable: string;
  };
  softSkills: {
    communicationAbility: number;
    teamworkCollaboration: number;
    projectInitiative: number;
  };
}
const initialFormData: FormData = {
  academic: {
    finalDegreeGPA: 0,
    thirdYearGPA: 0,
    yearOfGraduation: 0
  },
  technical: {
    writingPrograms: 0,
    programmingFundamentals: 0,
    debuggingAbility: 0,
    buildCompleteApp: 0,
    learnNewTech: 0
  },
  practical: {
    projectsCompleted: 0,
    highestProjectLevel: '',
    ictWorkExperience: ''
  },
  professional: {
    certifications: 0,
    cvPortfolioReadiness: 0,
    linkedinAvailable: '',
    githubAvailable: ''
  },
  softSkills: {
    communicationAbility: 0,
    teamworkCollaboration: 0,
    projectInitiative: 0
  }
};
export function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const startAssessment = () => {
    setCurrentPage('assessment');
  };
  const completeAssessment = () => {
    setCurrentPage('results');
  };
  const startNewPrediction = () => {
    setFormData(initialFormData);
    setCurrentPage('landing');
  };
  const goBackToLanding = () => {
    setCurrentPage('landing');
  };
  switch (currentPage) {
    case 'landing':
      return <LandingPage onStartPrediction={startAssessment} />;
    case 'assessment':
      return (
        <AssessmentWizard
          formData={formData}
          onUpdateFormData={setFormData}
          onComplete={completeAssessment}
          onBack={goBackToLanding} />);


    case 'results':
      return <PredictionResults onNewPrediction={startNewPrediction} />;
    default:
      return <LandingPage onStartPrediction={startAssessment} />;
  }
}