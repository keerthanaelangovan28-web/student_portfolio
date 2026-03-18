import { useState } from 'react';
import { Download, Share2, FileJson, Edit2 } from 'lucide-react';
import { usePortfolioStore } from '../store/portfolioStore';
import { useToast } from '../hooks/useToast';
import { downloadPDF, fallbackPrint } from '../utils/pdfUtils';

export const ReviewForm: React.FC = () => {
  const { data: portfolioData, setCurrentStep } = usePortfolioStore();
  const { addToast } = useToast();
  const [pdfProgress, setPdfProgress] = useState(0);

  const handleExportPDF = async () => {
    try {
      setPdfProgress(0);
      const success = await downloadPDF(portfolioData, (progress) => {
        setPdfProgress(progress);
      });
      
      if (success) {
        addToast('success', 'PDF exported successfully!');
      } else {
        addToast('warning', 'PDF generation failed. Try using browser print instead.');
        fallbackPrint();
      }
    } catch (error) {
      console.error('PDF export error:', error);
      addToast('error', 'Failed to export PDF. Please try again.');
      fallbackPrint();
    }
  };

  const handleExportJSON = () => {
    const jsonData = JSON.stringify(portfolioData, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${portfolioData.personal.fullName || 'portfolio'}_backup.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast('success', 'Portfolio data exported as JSON');
  };

  const handleShare = async () => {
    try {
      const jsonData = JSON.stringify(portfolioData);
      const encoded = btoa(encodeURIComponent(jsonData));
      const url = `${window.location.origin}${window.location.pathname}#portfolio=${encoded}`;
      
      await navigator.clipboard.writeText(url);
      addToast('success', 'Share link copied to clipboard!');
    } catch (error) {
      console.error('Share error:', error);
      addToast('error', 'Failed to generate share link');
    }
  };

  const { personal, education, experience, projects, skills } = portfolioData;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Review Your Portfolio
        </h2>
        <p className="text-slate-500">
          Make sure everything looks good before exporting
        </p>
      </div>

      <div className="space-y-4">
        <ReviewSection
          title="Personal Information"
          onEdit={() => setCurrentStep(0)}
          isEmpty={!personal.fullName}
        >
          <div className="flex items-start gap-4">
            {personal.profileImage && (
              <img
                src={personal.profileImage}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover flex-shrink-0"
              />
            )}
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {personal.fullName || 'No name added'}
              </h3>
              <p className="text-primary-600">{personal.title || 'No title added'}</p>
              <p className="text-sm text-slate-500 mt-1">{personal.email}</p>
              {personal.location && (
                <p className="text-sm text-slate-500">{personal.location}</p>
              )}
            </div>
          </div>
        </ReviewSection>

        <ReviewSection
          title="Education"
          count={education.length}
          onEdit={() => setCurrentStep(1)}
          isEmpty={education.length === 0}
        >
          {education.map((edu) => (
            <div key={edu.id} className="py-2">
              <h4 className="font-medium text-slate-900 dark:text-white">{edu.institution}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}
              </p>
            </div>
          ))}
        </ReviewSection>

        <ReviewSection
          title="Experience"
          count={experience.length}
          onEdit={() => setCurrentStep(2)}
          isEmpty={experience.length === 0}
        >
          {experience.map((exp) => (
            <div key={exp.id} className="py-2">
              <h4 className="font-medium text-slate-900 dark:text-white">{exp.company}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">{exp.position}</p>
            </div>
          ))}
        </ReviewSection>

        <ReviewSection
          title="Projects"
          count={projects.length}
          onEdit={() => setCurrentStep(3)}
          isEmpty={projects.length === 0}
        >
          {projects.map((proj) => (
            <div key={proj.id} className="py-2">
              <h4 className="font-medium text-slate-900 dark:text-white">{proj.title}</h4>
              {proj.technologies.length > 0 && (
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {proj.technologies.join(', ')}
                </p>
              )}
            </div>
          ))}
        </ReviewSection>

        <ReviewSection
          title="Skills"
          count={skills.length}
          onEdit={() => setCurrentStep(4)}
          isEmpty={skills.length === 0}
        >
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </ReviewSection>
      </div>

      <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleExportPDF}
            disabled={pdfProgress > 0 && pdfProgress < 100}
            className="btn btn-primary flex-1"
          >
            {pdfProgress > 0 && pdfProgress < 100 ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Generating... {pdfProgress}%
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Export PDF
              </>
            )}
          </button>
          <button
            onClick={handleShare}
            className="btn btn-secondary flex-1"
          >
            <Share2 className="w-4 h-4" />
            Share Link
          </button>
          <button
            onClick={handleExportJSON}
            className="btn btn-secondary"
          >
            <FileJson className="w-4 h-4" />
            Export JSON
          </button>
        </div>
      </div>
    </div>
  );
};

interface ReviewSectionProps {
  title: string;
  count?: number;
  onEdit: () => void;
  isEmpty: boolean;
  children: React.ReactNode;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({
  title,
  count,
  onEdit,
  isEmpty,
  children,
}) => {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-slate-900 dark:text-white">{title}</h3>
          {count !== undefined && (
            <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded-full text-xs">
              {count}
            </span>
          )}
          {isEmpty && (
            <span className="px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full text-xs">
              Missing
            </span>
          )}
        </div>
        <button
          onClick={onEdit}
          className="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          aria-label={`Edit ${title}`}
        >
          <Edit2 className="w-4 h-4" />
        </button>
      </div>
      <div className="text-sm text-slate-600 dark:text-slate-400">
        {children}
      </div>
    </div>
  );
};
