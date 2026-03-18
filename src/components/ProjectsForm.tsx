import { useState } from 'react';
import { Plus, Trash2, FolderKanban, X } from 'lucide-react';
import { usePortfolioStore } from '../store/portfolioStore';
import type { ProjectEntry } from '../types/portfolio';

export const ProjectsForm: React.FC = () => {
  const { data, addProject, updateProject, removeProject } = usePortfolioStore();
  const projects = data.projects;

  return (
    <div className="space-y-6">
      {projects.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <FolderKanban className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
            No projects added yet
          </h3>
          <p className="text-slate-500 mb-4">
            Highlight your best projects with technologies used.
          </p>
          <button
            onClick={addProject}
            className="btn btn-primary"
          >
            <Plus className="w-4 h-4" />
            Add Project
          </button>
        </div>
      ) : (
        <>
          {projects.map((project, index) => (
            <ProjectEntryForm
              key={project.id}
              entry={project}
              index={index}
              onUpdate={(data) => updateProject(project.id, data)}
              onRemove={() => removeProject(project.id)}
              canRemove={projects.length > 1}
            />
          ))}
          
          {projects.length < 6 && (
            <button
              onClick={addProject}
              className="btn btn-secondary w-full"
            >
              <Plus className="w-4 h-4" />
              Add Project
            </button>
          )}
        </>
      )}
    </div>
  );
};

interface ProjectEntryFormProps {
  entry: ProjectEntry;
  index: number;
  onUpdate: (data: Partial<ProjectEntry>) => void;
  onRemove: () => void;
  canRemove: boolean;
}

const ProjectEntryForm: React.FC<ProjectEntryFormProps> = ({
  entry,
  index,
  onUpdate,
  onRemove,
  canRemove,
}) => {
  const [newTech, setNewTech] = useState('');

  const handleAddTech = () => {
    if (newTech.trim() && !entry.technologies.includes(newTech.trim())) {
      onUpdate({ technologies: [...entry.technologies, newTech.trim()] });
      setNewTech('');
    }
  };

  const handleRemoveTech = (techIndex: number) => {
    onUpdate({
      technologies: entry.technologies.filter((_, i) => i !== techIndex),
    });
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-slate-900 dark:text-white">
          Project {index + 1}
        </h3>
        {canRemove && (
          <button
            onClick={onRemove}
            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            aria-label="Remove project"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Project Title *</label>
          <input
            type="text"
            value={entry.title}
            onChange={(e) => onUpdate({ title: e.target.value })}
            className="input"
            placeholder="E-commerce Platform"
          />
        </div>

        <div>
          <label className="label">Live URL</label>
          <input
            type="url"
            value={entry.link}
            onChange={(e) => onUpdate({ link: e.target.value })}
            className="input"
            placeholder="https://example.com"
          />
        </div>

        <div>
          <label className="label">GitHub Repository</label>
          <input
            type="url"
            value={entry.github}
            onChange={(e) => onUpdate({ github: e.target.value })}
            className="input"
            placeholder="https://github.com/username/repo"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="label">Description *</label>
        <textarea
          value={entry.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          className="input resize-none"
          rows={3}
          placeholder="What does this project do? What problem does it solve?"
        />
      </div>

      <div className="mt-4">
        <label className="label">Technologies Used</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {entry.technologies.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm"
            >
              {tech}
              <button
                onClick={() => handleRemoveTech(techIndex)}
                className="p-0.5 hover:bg-primary-200 dark:hover:bg-primary-800 rounded-full transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newTech}
            onChange={(e) => setNewTech(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTech()}
            className="input flex-1"
            placeholder="Add a technology (e.g., React, Node.js)..."
          />
          <button
            onClick={handleAddTech}
            disabled={!newTech.trim()}
            className="btn btn-secondary"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <p className="text-xs text-slate-500 mt-2">
          Press Enter or click + to add technologies
        </p>
      </div>
    </div>
  );
};
