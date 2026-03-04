import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRightIcon,
  ArrowLeftIcon,
  SparklesIcon,
  AlertCircleIcon,
  HomeIcon } from
'lucide-react';
import { StepIndicator } from '../components/shared/StepIndicator';
import { FormData } from '../App';
interface AssessmentWizardProps {
  formData: FormData;
  onUpdateFormData: (data: FormData) => void;
  onComplete: () => void;
  onBack: () => void;
}
/* ── Inline Rating Row (table-style 1–5) ── */
function RatingRow({
  label,
  value,
  onChange,
  error





}: {label: string;value: number;onChange: (v: number) => void;error?: boolean;}) {
  return (
    <div
      className={`flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0 ${error ? 'bg-red-50/50 -mx-2 px-2 rounded-lg' : ''}`}>

      <span
        className={`text-sm flex-1 pr-4 ${error ? 'text-red-600' : 'text-gray-700'}`}>

        {label}
      </span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) =>
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${n === value ? 'bg-blue-500 text-white shadow-sm' : error ? 'bg-red-100 text-red-400 hover:bg-red-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>

            {n}
          </button>
        )}
        <span className="w-8 text-center text-gray-300">—</span>
      </div>
    </div>);

}
/* ── Inline CV Rating (horizontal with question) ── */
function InlineRating({
  question,
  value,
  onChange,
  error





}: {question: string;value: number;onChange: (v: number) => void;error?: boolean;}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-4 py-2 ${error ? 'bg-red-50/50 -mx-2 px-2 rounded-lg' : ''}`}>

      <span className={`text-sm ${error ? 'text-red-500' : 'text-gray-500'}`}>
        {question}
      </span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) =>
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${n === value ? 'bg-blue-500 text-white shadow-sm' : error ? 'bg-red-100 text-red-400 hover:bg-red-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>

            {n}
          </button>
        )}
        <span className="w-8 text-center text-gray-300">—</span>
      </div>
    </div>);

}
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 280 : -280,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 280 : -280,
    opacity: 0
  })
};
const graduationYears = [2020, 2021, 2022, 2023, 2024, 2025];
const nextLabels: Record<number, string> = {
  1: 'Next: Technical Skills',
  2: 'Next: Projects',
  3: 'Next: Career Readiness',
  4: 'Next: Soft Skills'
};
const stepMeta: Record<
  number,
  {
    title: string;
    subtitle: string;
  }> =
{
  1: {
    title: 'Academic Performance',
    subtitle:
    'Your core academic results — the strongest predictors of employability'
  },
  2: {
    title: 'Technical Skill Readiness',
    subtitle: 'Rate from 1 (Very Low) to 5 (Very High)'
  },
  3: {
    title: 'Practical Exposure & Projects',
    subtitle:
    'Real-world experience and project work are very strong employability signals'
  },
  4: {
    title: 'Professional & Career Readiness',
    subtitle: 'Certifications, CV quality, and professional online presence'
  },
  5: {
    title: 'Soft Skills',
    subtitle: 'Rate from 1 (Very Low) to 5 (Very High)'
  }
};
export function AssessmentWizard({
  formData,
  onUpdateFormData,
  onComplete,
  onBack
}: AssessmentWizardProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [direction, setDirection] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const [showErrors, setShowErrors] = useState(false);
  /* ── updaters ── */
  const updateAcademic = (d: Partial<FormData['academic']>) =>
  onUpdateFormData({
    ...formData,
    academic: {
      ...formData.academic,
      ...d
    }
  });
  const updateTechnical = (d: Partial<FormData['technical']>) =>
  onUpdateFormData({
    ...formData,
    technical: {
      ...formData.technical,
      ...d
    }
  });
  const updatePractical = (d: Partial<FormData['practical']>) =>
  onUpdateFormData({
    ...formData,
    practical: {
      ...formData.practical,
      ...d
    }
  });
  const updateProfessional = (d: Partial<FormData['professional']>) =>
  onUpdateFormData({
    ...formData,
    professional: {
      ...formData.professional,
      ...d
    }
  });
  const updateSoftSkills = (d: Partial<FormData['softSkills']>) =>
  onUpdateFormData({
    ...formData,
    softSkills: {
      ...formData.softSkills,
      ...d
    }
  });
  /* ── validation ── */
  const validateStep = (step: number): string[] => {
    const errs: string[] = [];
    switch (step) {
      case 1:
        if (!formData.academic.finalDegreeGPA) errs.push('finalDegreeGPA');
        if (!formData.academic.thirdYearGPA) errs.push('thirdYearGPA');
        if (!formData.academic.yearOfGraduation) errs.push('yearOfGraduation');
        break;
      case 2:
        if (!formData.technical.writingPrograms) errs.push('writingPrograms');
        if (!formData.technical.programmingFundamentals)
        errs.push('programmingFundamentals');
        if (!formData.technical.debuggingAbility) errs.push('debuggingAbility');
        if (!formData.technical.buildCompleteApp) errs.push('buildCompleteApp');
        if (!formData.technical.learnNewTech) errs.push('learnNewTech');
        break;
      case 3:
        if (!formData.practical.projectsCompleted)
        errs.push('projectsCompleted');
        if (!formData.practical.highestProjectLevel)
        errs.push('highestProjectLevel');
        if (!formData.practical.ictWorkExperience)
        errs.push('ictWorkExperience');
        break;
      case 4:
        if (
        !formData.professional.certifications &&
        formData.professional.certifications !== 0)

        errs.push('certifications');
        if (!formData.professional.cvPortfolioReadiness)
        errs.push('cvPortfolioReadiness');
        if (!formData.professional.linkedinAvailable)
        errs.push('linkedinAvailable');
        if (!formData.professional.githubAvailable) errs.push('githubAvailable');
        break;
      case 5:
        if (!formData.softSkills.communicationAbility)
        errs.push('communicationAbility');
        if (!formData.softSkills.teamworkCollaboration)
        errs.push('teamworkCollaboration');
        if (!formData.softSkills.projectInitiative)
        errs.push('projectInitiative');
        break;
    }
    return errs;
  };
  const hasError = (field: string) => showErrors && errors.includes(field);
  const goNext = () => {
    const stepErrors = validateStep(currentStep);
    if (stepErrors.length > 0) {
      setErrors(stepErrors);
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setErrors([]);
    if (currentStep < 5) {
      setDirection(1);
      setCurrentStep((p) => p + 1 as 1 | 2 | 3 | 4 | 5);
    }
  };
  const handleComplete = () => {
    const stepErrors = validateStep(currentStep);
    if (stepErrors.length > 0) {
      setErrors(stepErrors);
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setErrors([]);
    onComplete();
  };
  const goBack = () => {
    setShowErrors(false);
    setErrors([]);
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep((p) => p - 1 as 1 | 2 | 3 | 4 | 5);
    }
  };
  const inputClass = (field: string) =>
  `w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm ${hasError(field) ? 'border-red-300 bg-red-50/50' : 'border-gray-200'}`;
  const selectClass = (field: string) =>
  `w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none bg-white cursor-pointer text-sm ${hasError(field) ? 'border-red-300 bg-red-50/50' : 'border-gray-200'}`;
  return (
    <div className="min-h-screen w-full bg-blue-50/40 flex flex-col">
      {/* ── Home Button ── */}
      <div className="w-full bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors font-medium">

            <HomeIcon className="w-4 h-4" />
            Home
          </button>
          <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">
            Employment Readiness Assessment
          </span>
        </div>
      </div>

      {/* ── Page Header ── */}
      <div className="pt-8 pb-2 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Employment Readiness Assessment
        </h1>
        <p className="text-gray-500 text-sm">
          Step {currentStep} of 5 — Complete all sections to receive your
          prediction
        </p>
      </div>

      {/* ── Step Indicator ── */}
      <div className="py-6 px-4">
        <StepIndicator currentStep={currentStep} />
      </div>

      {/* ── Card ── */}
      <main className="flex-1 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30
                }}>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  {/* Card Header */}
                  <div className="px-8 pt-8 pb-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                        {currentStep}
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                          {stepMeta[currentStep].title}
                        </h2>
                        <p className="text-sm text-blue-400 mt-0.5">
                          {stepMeta[currentStep].subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Error Banner */}
                  {showErrors && errors.length > 0 &&
                  <div className="mx-8 mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
                      <AlertCircleIcon className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span className="text-sm text-red-600">
                        Please fill in all required fields before proceeding.
                      </span>
                    </div>
                  }

                  {/* Card Body */}
                  <div className="px-8 pb-8">
                    {/* ═══ Step 1: Academic ═══ */}
                    {currentStep === 1 &&
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Final Degree GPA{' '}
                              <span className="text-red-400">*</span>
                            </label>
                            <input
                            type="number"
                            min="0"
                            max="4"
                            step="0.01"
                            value={formData.academic.finalDegreeGPA || ''}
                            onChange={(e) =>
                            updateAcademic({
                              finalDegreeGPA:
                              parseFloat(e.target.value) || 0
                            })
                            }
                            className={inputClass('finalDegreeGPA')}
                            placeholder="e.g. 3.65" />

                            <p className="text-xs text-gray-400 mt-1">
                              Out of 4.0
                            </p>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              GPA at End of Third Year{' '}
                              <span className="text-red-400">*</span>
                            </label>
                            <input
                            type="number"
                            min="0"
                            max="4"
                            step="0.01"
                            value={formData.academic.thirdYearGPA || ''}
                            onChange={(e) =>
                            updateAcademic({
                              thirdYearGPA: parseFloat(e.target.value) || 0
                            })
                            }
                            className={inputClass('thirdYearGPA')}
                            placeholder="e.g. 3.50" />

                            <p className="text-xs text-gray-400 mt-1">
                              Out of 4.0
                            </p>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Year of Graduation{' '}
                            <span className="text-red-400">*</span>
                          </label>
                          <select
                          value={formData.academic.yearOfGraduation || ''}
                          onChange={(e) =>
                          updateAcademic({
                            yearOfGraduation: parseInt(e.target.value) || 0
                          })
                          }
                          className={`${selectClass('yearOfGraduation')} md:w-56`}>

                            <option value="">Select year...</option>
                            {graduationYears.map((y) =>
                          <option key={y} value={y}>
                                {y}
                              </option>
                          )}
                          </select>
                        </div>
                      </div>
                    }

                    {/* ═══ Step 2: Technical ═══ */}
                    {currentStep === 2 &&
                    <div>
                        <div className="flex items-center justify-end mb-1 pr-8">
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((n) =>
                          <span
                            key={n}
                            className="w-9 text-center text-xs text-gray-400 font-medium">

                                {n}
                              </span>
                          )}
                          </div>
                        </div>

                        <RatingRow
                        label="Ability to write programs *"
                        value={formData.technical.writingPrograms}
                        onChange={(v) =>
                        updateTechnical({
                          writingPrograms: v
                        })
                        }
                        error={hasError('writingPrograms')} />

                        <RatingRow
                        label="Understanding programming fundamentals *"
                        value={formData.technical.programmingFundamentals}
                        onChange={(v) =>
                        updateTechnical({
                          programmingFundamentals: v
                        })
                        }
                        error={hasError('programmingFundamentals')} />

                        <RatingRow
                        label="Debugging ability *"
                        value={formData.technical.debuggingAbility}
                        onChange={(v) =>
                        updateTechnical({
                          debuggingAbility: v
                        })
                        }
                        error={hasError('debuggingAbility')} />

                        <RatingRow
                        label="Ability to build a complete application *"
                        value={formData.technical.buildCompleteApp}
                        onChange={(v) =>
                        updateTechnical({
                          buildCompleteApp: v
                        })
                        }
                        error={hasError('buildCompleteApp')} />

                        <RatingRow
                        label="Ability to learn new technologies independently *"
                        value={formData.technical.learnNewTech}
                        onChange={(v) =>
                        updateTechnical({
                          learnNewTech: v
                        })
                        }
                        error={hasError('learnNewTech')} />

                      </div>
                    }

                    {/* ═══ Step 3: Projects ═══ */}
                    {currentStep === 3 &&
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Number of Projects Completed{' '}
                              <span className="text-red-400">*</span>
                            </label>
                            <input
                            type="number"
                            min="0"
                            value={formData.practical.projectsCompleted || ''}
                            onChange={(e) =>
                            updatePractical({
                              projectsCompleted:
                              parseInt(e.target.value) || 0
                            })
                            }
                            className={inputClass('projectsCompleted')}
                            placeholder="e.g. 4" />

                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Highest Project Level Completed{' '}
                              <span className="text-red-400">*</span>
                            </label>
                            <select
                            value={formData.practical.highestProjectLevel}
                            onChange={(e) =>
                            updatePractical({
                              highestProjectLevel: e.target.value
                            })
                            }
                            className={selectClass('highestProjectLevel')}>

                              <option value="">Select...</option>
                              <option value="individual_assignment">
                                Individual Assignment
                              </option>
                              <option value="group_project">
                                Group Project
                              </option>
                              <option value="fyp">
                                Final Year Project (FYP)
                              </option>
                              <option value="industry_collaboration">
                                Industry Collaboration
                              </option>
                              <option value="published_deployed">
                                Published / Deployed System
                              </option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            ICT-Related Work Experience{' '}
                            <span className="text-red-400">*</span>
                          </label>
                          <select
                          value={formData.practical.ictWorkExperience}
                          onChange={(e) =>
                          updatePractical({
                            ictWorkExperience: e.target.value
                          })
                          }
                          className={`${selectClass('ictWorkExperience')} md:w-56`}>

                            <option value="">Select...</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                          </select>
                        </div>
                      </div>
                    }

                    {/* ═══ Step 4: Career ═══ */}
                    {currentStep === 4 &&
                    <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Certifications Completed{' '}
                            <span className="text-red-400">*</span>
                          </label>
                          <input
                          type="number"
                          min="0"
                          value={formData.professional.certifications || ''}
                          onChange={(e) =>
                          updateProfessional({
                            certifications: parseInt(e.target.value) || 0
                          })
                          }
                          className={inputClass('certifications')}
                          placeholder="e.g. 2" />

                          <p className="text-xs text-blue-400 mt-1">
                            e.g. AWS, Google, Microsoft, CompTIA
                          </p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            CV / Portfolio Readiness{' '}
                            <span className="text-red-400">*</span>
                          </label>
                          <InlineRating
                          question="How polished and ready is your CV / portfolio?"
                          value={formData.professional.cvPortfolioReadiness}
                          onChange={(v) =>
                          updateProfessional({
                            cvPortfolioReadiness: v
                          })
                          }
                          error={hasError('cvPortfolioReadiness')} />

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              LinkedIn Profile Available{' '}
                              <span className="text-red-400">*</span>
                            </label>
                            <select
                            value={formData.professional.linkedinAvailable}
                            onChange={(e) =>
                            updateProfessional({
                              linkedinAvailable: e.target.value
                            })
                            }
                            className={selectClass('linkedinAvailable')}>

                              <option value="">Select...</option>
                              <option value="yes_active">
                                Yes, active and updated
                              </option>
                              <option value="yes_not_updated">
                                Yes, but not updated
                              </option>
                              <option value="no">No</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              GitHub / Portfolio Available{' '}
                              <span className="text-red-400">*</span>
                            </label>
                            <select
                            value={formData.professional.githubAvailable}
                            onChange={(e) =>
                            updateProfessional({
                              githubAvailable: e.target.value
                            })
                            }
                            className={selectClass('githubAvailable')}>

                              <option value="">Select...</option>
                              <option value="yes_with_projects">
                                Yes, with projects
                              </option>
                              <option value="yes_empty">Yes, but empty</option>
                              <option value="no">No</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    }

                    {/* ═══ Step 5: Soft Skills ═══ */}
                    {currentStep === 5 &&
                    <div>
                        <div className="flex items-center justify-end mb-1 pr-8">
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((n) =>
                          <span
                            key={n}
                            className="w-9 text-center text-xs text-gray-400 font-medium">

                                {n}
                              </span>
                          )}
                          </div>
                        </div>

                        <RatingRow
                        label="Communication ability *"
                        value={formData.softSkills.communicationAbility}
                        onChange={(v) =>
                        updateSoftSkills({
                          communicationAbility: v
                        })
                        }
                        error={hasError('communicationAbility')} />

                        <RatingRow
                        label="Teamwork / collaboration *"
                        value={formData.softSkills.teamworkCollaboration}
                        onChange={(v) =>
                        updateSoftSkills({
                          teamworkCollaboration: v
                        })
                        }
                        error={hasError('teamworkCollaboration')} />

                        <RatingRow
                        label="Initiative in projects *"
                        value={formData.softSkills.projectInitiative}
                        onChange={(v) =>
                        updateSoftSkills({
                          projectInitiative: v
                        })
                        }
                        error={hasError('projectInitiative')} />

                      </div>
                    }
                  </div>

                  {/* ── Footer Actions ── */}
                  <div className="px-8 py-5 flex items-center justify-between gap-4">
                    <div>
                      {currentStep > 1 &&
                      <button
                        onClick={goBack}
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-gray-600 text-sm font-medium rounded-full hover:bg-gray-50 transition-colors">

                          <ArrowLeftIcon className="w-4 h-4" />
                          Back
                        </button>
                      }
                    </div>

                    {currentStep < 5 ?
                    <button
                      onClick={goNext}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-full hover:bg-blue-600 transition-colors">

                        {nextLabels[currentStep]}
                        <ArrowRightIcon className="w-4 h-4" />
                      </button> :

                    <button
                      onClick={handleComplete}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-full hover:bg-blue-600 transition-colors">

                        <SparklesIcon className="w-4 h-4" />
                        Predict Employability
                      </button>
                    }
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>);

}