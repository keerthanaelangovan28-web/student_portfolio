import { Plus, Trash2, GraduationCap } from 'lucide-react';
import { usePortfolioStore } from '../store/portfolioStore';
import type { EducationEntry } from '../types/portfolio';

export const EducationForm: React.FC = () => {
  const { data, addEducation, updateEducation, removeEducation } = usePortfolioStore();
  const education = data.education;

  return (
    <div className="space-y-6">
      {education.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <GraduationCap className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
            No education added yet
          </h3>
          <p className="text-slate-500 mb-4">
            Add your educational background to showcase your qualifications.
          </p>
          <button
            onClick={addEducation}
            className="btn btn-primary"
          >
            <Plus className="w-4 h-4" />
            Add Education
          </button>
        </div>
      ) : (
        <>
          {education.map((edu, index) => (
            <EducationEntryForm
              key={edu.id}
              entry={edu}
              index={index}
              onUpdate={(data) => updateEducation(edu.id, data)}
              onRemove={() => removeEducation(edu.id)}
              canRemove={education.length > 1}
            />
          ))}
          
          {education.length < 5 && (
            <button
              onClick={addEducation}
              className="btn btn-secondary w-full"
            >
              <Plus className="w-4 h-4" />
              Add Education
            </button>
          )}
        </>
      )}
    </div>
  );
};

interface EducationEntryFormProps {
  entry: EducationEntry;
  index: number;
  onUpdate: (data: Partial<EducationEntry>) => void;
  onRemove: () => void;
  canRemove: boolean;
}

const EducationEntryForm: React.FC<EducationEntryFormProps> = ({
  entry,
  index,
  onUpdate,
  onRemove,
  canRemove,
}) => {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-slate-900 dark:text-white">
          Education {index + 1}
        </h3>
        {canRemove && (
          <button
            onClick={onRemove}
            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            aria-label="Remove education"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Institution *</label>
          <input
            type="text"
            value={entry.institution}
            onChange={(e) => onUpdate({ institution: e.target.value })}
            className="input"
            placeholder="University name"
          />
        </div>

        <div>
          <label className="label">Degree *</label>
          <input
            type="text"
            value={entry.degree}
            onChange={(e) => onUpdate({ degree: e.target.value })}
            className="input"
            placeholder="Bachelor of Science"
          />
        </div>

        <div>
          <label className="label">Field of Study *</label>
          <input
            type="text"
            value={entry.fieldOfStudy}
            onChange={(e) => onUpdate({ fieldOfStudy: e.target.value })}
            className="input"
            placeholder="Computer Science"
          />
        </div>

        <div>
          <label className="label">Start Date *</label>
          <input
            type="month"
            value={entry.startDate}
            onChange={(e) => onUpdate({ startDate: e.target.value })}
            className="input"
          />
        </div>

        <div>
          <label className="label">End Date</label>
          <input
            type="month"
            value={entry.endDate}
            onChange={(e) => onUpdate({ endDate: e.target.value })}
            className="input"
            disabled={entry.current}
          />
        </div>

        <div className="flex items-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={entry.current}
              onChange={(e) => onUpdate({ 
                current: e.target.checked,
                endDate: e.target.checked ? undefined : entry.endDate,
              })}
              className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-slate-700 dark:text-slate-300">Currently studying</span>
          </label>
        </div>
      </div>

      <div className="mt-4">
        <label className="label">Description</label>
        <textarea
          value={entry.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          className="input resize-none"
          rows={3}
          placeholder="Relevant coursework, honors, achievements..."
        />
      </div>
    </div>
  );
};
