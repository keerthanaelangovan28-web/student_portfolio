import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Globe } from 'lucide-react';
import { usePortfolioStore } from '../store/portfolioStore';
import { PROFICIENCY_LABELS } from '../types/portfolio';

export const LivePreview: React.FC = () => {
  const { data: portfolioData, isDarkMode } = usePortfolioStore();
  const { personal, education, experience, projects, skills } = portfolioData;

  const hasContent = personal.fullName || education.length > 0 || experience.length > 0 || projects.length > 0 || skills.length > 0;

  if (!hasContent) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700">
        <div className="text-center p-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
            <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
            Live Preview
          </h3>
          <p className="text-slate-500 max-w-xs mx-auto">
            Start filling in your portfolio details to see a live preview of your portfolio
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-full overflow-auto rounded-xl ${isDarkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}>
      <div className="min-h-full p-6">
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-6">
              {personal.profileImage ? (
                <img
                  src={personal.profileImage}
                  alt={personal.fullName}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-primary-100 dark:border-primary-900"
                />
              ) : (
                <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                  <span className="text-3xl font-bold text-slate-400">
                    {personal.fullName?.charAt(0) || '?'}
                  </span>
                </div>
              )}
              
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                {personal.fullName || 'Your Name'}
              </h1>
              
              <p className="text-primary-600 font-medium mb-3">
                {personal.title || 'Your Professional Title'}
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                {personal.email && (
                  <span className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {personal.email}
                  </span>
                )}
                {personal.phone && (
                  <span className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    {personal.phone}
                  </span>
                )}
                {personal.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {personal.location}
                  </span>
                )}
              </div>
              
              {personal.bio && (
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
                  {personal.bio}
                </p>
              )}
              
              {(personal.socialLinks.linkedin || personal.socialLinks.github || personal.socialLinks.website) && (
                <div className="flex justify-center gap-3 mt-4">
                  {personal.socialLinks.linkedin && (
                    <a href={personal.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#0077b5] text-white rounded-lg hover:opacity-90 transition-opacity">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {personal.socialLinks.github && (
                    <a href={personal.socialLinks.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#333] text-white rounded-lg hover:opacity-90 transition-opacity">
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {personal.socialLinks.website && (
                    <a href={personal.socialLinks.website} target="_blank" rel="noopener noreferrer" className="p-2 bg-primary-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                      <Globe className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {skills.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3 border-b-2 border-primary-500 pb-1 inline-block">
                  Skills
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {skills.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          {skill.name}
                        </span>
                        <span className="text-xs text-slate-500">
                          {PROFICIENCY_LABELS[skill.proficiency]}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.proficiency * 25}%` }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                          className="h-full bg-primary-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {education.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3 border-b-2 border-primary-500 pb-1 inline-block">
                  Education
                </h2>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-white">
                            {edu.institution}
                          </h3>
                          <p className="text-sm text-primary-600">
                            {edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}
                          </p>
                        </div>
                        <span className="text-xs text-slate-500">
                          {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                        </span>
                      </div>
                      {edu.description && (
                        <p className="text-sm text-slate-500 mt-1">{edu.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {experience.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3 border-b-2 border-primary-500 pb-1 inline-block">
                  Experience
                </h2>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-white">
                            {exp.company}
                          </h3>
                          <p className="text-sm text-primary-600">{exp.position}</p>
                        </div>
                        <span className="text-xs text-slate-500">
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                        </span>
                      </div>
                      {exp.description && (
                        <p className="text-sm text-slate-500 mt-1">{exp.description}</p>
                      )}
                      {exp.achievements.length > 0 && (
                        <ul className="text-sm text-slate-500 mt-2 list-disc list-inside">
                          {exp.achievements.slice(0, 2).map((achievement, i) => (
                            <li key={i}>{achievement}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {projects.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3 border-b-2 border-primary-500 pb-1 inline-block">
                  Projects
                </h2>
                <div className="space-y-4">
                  {projects.map((proj) => (
                    <div key={proj.id} className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                      <h3 className="font-medium text-slate-900 dark:text-white">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">{proj.description}</p>
                      {proj.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {proj.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="text-center text-xs text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-700">
              Generated with Student Portfolio Builder
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
