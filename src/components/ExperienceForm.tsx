import { useState } from 'react';
import { Plus, Trash2, Briefcase, GripVertical } from 'lucide-react';
import { usePortfolioStore } from '../store/portfolioStore';
import type { ExperienceEntry } from '../types/portfolio';

export const ExperienceForm: React.FC = () => {
  const { data, addExperience, updateExperience, removeExperience } = usePortfolioStore();
  const experience = data.experience;

  return (
    <div className="space-y-6">
      {experience.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <Briefcase className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
            No experience added yet
          </h3>
          <p className="text-slate-500 mb-4">
            Showcase your professional experience and key achievements.
          </p>
          <button
            onClick={addExperience}
            className="btn btn-primary"
          >
            <Plus className="w-4 h-4" />
            Add Experience
          </button>
        </div>
      ) : (
        <>
          {experience.map((exp, index) => (
            <ExperienceEntryForm
              key={exp.id}
              entry={exp}
              index={index}
              onUpdate={(data) => updateExperience(exp.id, data)}
              onRemove={() => removeExperience(exp.id)}
              canRemove={experience.length > 1}
            />
          ))}
          
          {experience.length < 5 && (
            <button
              onClick={addExperience}
              className="btn btn-secondary w-full"
            >
              <Plus className="w-4 h-4" />
              Add Experience
            </button>
          )}
        </>
      )}
    </div>
  );
};

interface ExperienceEntryFormProps {
  entry: ExperienceEntry;
  index: number;
  onUpdate: (data: Partial<ExperienceEntry>) => void;
  onRemove: () => void;
  canRemove: boolean;
}

const ExperienceEntryForm: React.FC<ExperienceEntryFormProps> = ({
  entry,
  index,
  onUpdate,
  onRemove,
  canRemove,
}) => {
  const [newAchievement, setNewAchievement] = useState('');

  const handleAddAchievement = () => {
    if (newAchievement.trim()) {
      onUpdate({ achievements: [...entry.achievements, newAchievement.trim()] });
      setNewAchievement('');
    }
  };

  const handleRemoveAchievement = (achIndex: number) => {
    onUpdate({
      achievements: entry.achievements.filter((_, i) => i !== achIndex),
    });
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-slate-900 dark:text-white">
          Experience {index + 1}
        </h3>
        {canRemove && (
          <button
            onClick={onRemove}
            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            aria-label="Remove experience"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Company *</label>
          <input
            type="text"
            value={entry.company}
            onChange={(e) => onUpdate({ company: e.target.value })}
            className="input"
            placeholder="Company name"
          />
        </div>

        <div>
          <label className="label">Position *</label>
          <input
            type="text"
            value={entry.position}
            onChange={(e) => onUpdate({ position: e.target.value })}
            className="input"
            placeholder="Job title"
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

        <div className="md:col-span-2 flex items-center">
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
            <span className="text-sm text-slate-700 dark:text-slate-300">Currently working here</span>
          </label>
        </div>
      </div>

      <div className="mt-4">
        <label className="label">Description *</label>
        <textarea
          value={entry.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          className="input resize-none"
          rows={3}
          placeholder="Brief overview of your role and responsibilities..."
        />
      </div>

      <div className="mt-4">
        <label className="label">Key Achievements</label>
        <div className="space-y-2">
          {entry.achievements.map((achievement, achIndex) => (
            <div
              key={achIndex}
              className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-700 rounded-lg"
            >
              <GripVertical className="w-4 h-4 text-slate-400 cursor-grab" />
              <span className="flex-1 text-sm">{achievement}</span>
              <button
                onClick={() => handleRemoveAchievement(achIndex)}
                className="p-1 text-slate-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newAchievement}
              onChange={(e) => setNewAchievement(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddAchievement()}
              className="input flex-1"
              placeholder="Add an achievement..."
            />
            <button
              onClick={handleAddAchievement}
              disabled={!newAchievement.trim()}
              className="btn btn-secondary"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
