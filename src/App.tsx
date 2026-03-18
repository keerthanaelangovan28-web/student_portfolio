import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, RotateCcw, Save, Eye, EyeOff, Menu, X } from 'lucide-react';
import { usePortfolioStore } from './store/portfolioStore';
import { useToast } from './hooks/useToast';
import { Stepper, StepContent, NavigationButtons } from './components/Stepper';
import { PersonalInfoForm } from './components/PersonalInfoForm';
import { EducationForm } from './components/EducationForm';
import { ExperienceForm } from './components/ExperienceForm';
import { ProjectsForm } from './components/ProjectsForm';
import { SkillsForm } from './components/SkillsForm';
import { ReviewForm } from './components/ReviewForm';
import { LivePreview } from './components/LivePreview';
import { ErrorBoundary } from './components/ErrorBoundary';

const STEPS = [
  'Personal',
  'Education',
  'Experience',
  'Projects',
  'Skills',
  'Review',
];

export default function App() {
  const { 
    currentStep, 
    setCurrentStep, 
    isDarkMode, 
    toggleDarkMode, 
    resetData,
    lastSaved 
  } = usePortfolioStore();
  const { addToast } = useToast();
  const [showPreview, setShowPreview] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSubmitting] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      resetData();
      addToast('info', 'Portfolio data has been reset');
    }
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <PersonalInfoForm />;
      case 1:
        return <EducationForm />;
      case 2:
        return <ExperienceForm />;
      case 3:
        return <ProjectsForm />;
      case 4:
        return <SkillsForm />;
      case 5:
        return <ReviewForm />;
      default:
        return null;
    }
  };

  const renderStepTitle = () => {
    switch (currentStep) {
      case 0:
        return 'Personal Information';
      case 1:
        return 'Education';
      case 2:
        return 'Experience';
      case 3:
        return 'Projects';
      case 4:
        return 'Skills';
      case 5:
        return 'Review & Export';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Portfolio Builder
                </h1>
                <p className="text-xs text-slate-500">Create your professional portfolio</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {lastSaved && (
                <span className="hidden sm:flex items-center gap-1 text-xs text-slate-500">
                  <Save className="w-3 h-3" />
                  Saved {new Date(lastSaved).toLocaleTimeString()}
                </span>
              )}
              
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="btn btn-ghost p-2 lg:hidden"
                aria-label={showPreview ? 'Hide preview' : 'Show preview'}
              >
                {showPreview ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>

              <button
                onClick={toggleDarkMode}
                className="btn btn-ghost p-2"
                aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={handleReset}
                className="btn btn-ghost p-2"
                aria-label="Reset all data"
              >
                <RotateCcw className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="btn btn-ghost p-2 lg:hidden"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="hidden lg:block pb-4">
            <Stepper
              steps={STEPS}
              currentStep={currentStep}
              onStepClick={setCurrentStep}
            />
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <div className="p-4 space-y-2">
                {STEPS.map((step, index) => (
                  <button
                    key={step}
                    onClick={() => {
                      setCurrentStep(index);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      currentStep === index
                        ? 'bg-primary-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {index + 1}. {step}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="lg:grid lg:grid-cols-5 lg:gap-6">
          <div className={`lg:col-span-3 ${showPreview ? '' : 'lg:w-full'}`}>
            <ErrorBoundary>
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {renderStepTitle()}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Step {currentStep + 1} of {STEPS.length}
                  </p>
                </div>

                <StepContent isActive={true}>
                  <ErrorBoundary>
                    {renderStepContent()}
                  </ErrorBoundary>
                </StepContent>

                <NavigationButtons
                  onPrevious={handlePrevious}
                  onNext={handleNext}
                  isFirst={currentStep === 0}
                  isLast={currentStep === STEPS.length - 1}
                  isSubmitting={isSubmitting}
                />
              </div>
            </ErrorBoundary>
          </div>

          <AnimatePresence>
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="hidden lg:block lg:col-span-2"
              >
                <div className="sticky top-24">
                  <h3 className="text-sm font-medium text-slate-500 mb-3 text-center">
                    Live Preview
                  </h3>
                  <ErrorBoundary>
                    <LivePreview />
                  </ErrorBoundary>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-700 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-slate-500">
            Student Portfolio Builder v1.0 • Built with React + TypeScript + Tailwind
          </p>
        </div>
      </footer>
    </div>
  );
}
