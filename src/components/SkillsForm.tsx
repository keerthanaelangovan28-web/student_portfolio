import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Sparkles, GripVertical, Star } from 'lucide-react';
import { usePortfolioStore } from '../store/portfolioStore';
import { useToast } from '../hooks/useToast';
import { filterSuggestions, detectCategory } from '../utils/skills';
import type { SkillCategory, ProficiencyLevel, SkillEntry } from '../types/portfolio';

const CATEGORIES: { value: SkillCategory; label: string; color: string }[] = [
  { value: 'technical', label: 'Technical', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
  { value: 'tool', label: 'Tools', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' },
  { value: 'language', label: 'Languages', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' },
  { value: 'soft', label: 'Soft Skills', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300' },
];

const PROFICIENCY_LEVELS: { value: ProficiencyLevel; label: string }[] = [
  { value: 1, label: 'Beginner' },
  { value: 2, label: 'Intermediate' },
  { value: 3, label: 'Advanced' },
  { value: 4, label: 'Expert' },
];

export const SkillsForm: React.FC = () => {
  const { data, addSkill, updateSkill, removeSkill, reorderSkills } = usePortfolioStore();
  const { addToast } = useToast();
  const [skillInput, setSkillInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('technical');
  const [selectedProficiency, setSelectedProficiency] = useState<ProficiencyLevel>(3);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (skillInput.trim()) {
      setSuggestions(filterSuggestions(skillInput));
    } else {
      setSuggestions([]);
    }
  }, [skillInput]);

  const handleAddSkill = (skillName?: string) => {
    const name = skillName || skillInput.trim();
    if (!name) return;

    const category = selectedCategory || detectCategory(name);
    addSkill({ name, category, proficiency: selectedProficiency });
    setSkillInput('');
    setSuggestions([]);
    addToast('success', `Added ${name}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      handleAddSkill();
    } else if (e.key === 'Backspace' && !skillInput && data.skills.length > 0) {
      const lastSkill = data.skills[data.skills.length - 1];
      removeSkill(lastSkill.id);
      addToast('info', `Removed ${lastSkill.name}`);
    }
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      reorderSkills(draggedIndex, index);
      setDraggedIndex(index);
    }
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const groupedSkills = data.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<SkillCategory, SkillEntry[]>);

  return (
    <div className="space-y-8">
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-primary-600" />
          <h3 className="font-medium text-slate-900 dark:text-white">Add New Skill</h3>
        </div>

        <div className="relative mb-4">
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="input pr-10"
              placeholder="Type a skill name..."
            />
            <button
              onClick={() => handleAddSkill()}
              disabled={!skillInput.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute z-10 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg overflow-hidden"
              >
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleAddSkill(suggestion)}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mb-4">
          <label className="label">Category</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.value
                    ? cat.color
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="label">Proficiency Level</label>
          <div className="flex flex-wrap gap-2">
            {PROFICIENCY_LEVELS.map((level) => (
              <button
                key={level.value}
                onClick={() => setSelectedProficiency(level.value)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  selectedProficiency === level.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {[1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className={`w-3 h-3 ${
                      star <= level.value
                        ? 'fill-current'
                        : 'text-slate-300 dark:text-slate-600'
                    }`}
                  />
                ))}
                {level.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {data.skills.length > 0 ? (
        <div className="space-y-6">
          {CATEGORIES.map((cat) => {
            const categorySkills = groupedSkills[cat.value];
            if (!categorySkills || categorySkills.length === 0) return null;

            return (
              <div key={cat.value} className="card p-6">
                <h3 className={`inline-flex px-3 py-1 rounded-full text-sm font-medium mb-4 ${cat.color}`}>
                  {cat.label}
                </h3>
                
                <div className="space-y-3">
                  {categorySkills.map((skill, index) => (
                    <SkillBar
                      key={skill.id}
                      skill={skill}
                      onUpdate={(data) => updateSkill(skill.id, data)}
                      onRemove={() => removeSkill(skill.id)}
                      onDragStart={() => handleDragStart(index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDragEnd={handleDragEnd}
                      isDragging={draggedIndex === index}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
            No skills added yet
          </h3>
          <p className="text-slate-500">
            Add your technical skills, tools, languages, and soft skills.
          </p>
        </div>
      )}

      {data.skills.length > 10 && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            You have {data.skills.length} skills. Consider focusing on your top 10 most relevant skills for your portfolio.
          </p>
        </div>
      )}
    </div>
  );
};

interface SkillBarProps {
  skill: SkillEntry;
  onUpdate: (data: Partial<SkillEntry>) => void;
  onRemove: () => void;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  isDragging: boolean;
}

const SkillBar: React.FC<SkillBarProps> = ({
  skill,
  onUpdate,
  onRemove,
  onDragStart,
  onDragOver,
  onDragEnd,
  isDragging,
}) => {
  const percentage = skill.proficiency * 25;

  return (
    <motion.div
      layout
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
      className={`flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg transition-all ${
        isDragging ? 'opacity-50 scale-[0.98]' : ''
      }`}
    >
      <GripVertical className="w-4 h-4 text-slate-400 cursor-grab flex-shrink-0" />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="font-medium text-slate-900 dark:text-white truncate">
            {skill.name}
          </span>
          <span className="text-xs text-slate-500">
            {PROFICIENCY_LEVELS.find((l) => l.value === skill.proficiency)?.label}
          </span>
        </div>
        <div className="h-2 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="h-full bg-primary-600 rounded-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-1">
        {[1, 2, 3, 4].map((level) => (
          <button
            key={level}
            onClick={() => onUpdate({ proficiency: level as ProficiencyLevel })}
            className={`p-1 transition-colors ${
              level <= skill.proficiency
                ? 'text-amber-500'
                : 'text-slate-300 dark:text-slate-600 hover:text-amber-400'
            }`}
          >
            <Star className={`w-4 h-4 ${level <= skill.proficiency ? 'fill-current' : ''}`} />
          </button>
        ))}
      </div>

      <button
        onClick={onRemove}
        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
