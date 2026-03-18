export const SUGGESTED_SKILLS = {
  technical: [
    'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'Go', 'Rust', 'PHP',
    'React', 'Vue', 'Angular', 'Svelte', 'Node.js', 'Express', 'Django', 'Flask', 'Spring',
    'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'GraphQL', 'REST API', 'SQL', 'MongoDB',
    'PostgreSQL', 'Redis', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Data Science',
    'HTML', 'CSS', 'Tailwind', 'SASS', 'Webpack', 'Vite', 'Git', 'CI/CD', 'DevOps'
  ],
  soft: [
    'Leadership', 'Communication', 'Teamwork', 'Problem Solving', 'Critical Thinking',
    'Adaptability', 'Time Management', 'Creativity', 'Collaboration', 'Presentation',
    'Mentoring', 'Conflict Resolution', 'Decision Making', 'Project Management'
  ],
  language: [
    'English', 'Spanish', 'French', 'German', 'Mandarin', 'Japanese', 'Korean', 'Portuguese',
    'Arabic', 'Hindi', 'Italian', 'Russian', 'Dutch', 'Swedish', 'Polish', 'Turkish'
  ],
  tool: [
    'VS Code', 'IntelliJ IDEA', 'Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator',
    'Postman', 'Jira', 'Confluence', 'Slack', 'Notion', 'GitHub', 'GitLab', 'Bitbucket',
    'Jenkins', 'Travis CI', 'CircleCI', 'Docker Desktop', 'Tableau', 'Power BI', 'Excel'
  ]
};

export const ALL_SKILLS = [
  ...SUGGESTED_SKILLS.technical,
  ...SUGGESTED_SKILLS.soft,
  ...SUGGESTED_SKILLS.language,
  ...SUGGESTED_SKILLS.tool
];

export const AUTO_DETECT_CATEGORY: Record<string, 'technical' | 'soft' | 'language' | 'tool'> = {
  'javascript': 'technical', 'typescript': 'technical', 'python': 'technical', 'java': 'technical',
  'c++': 'technical', 'c#': 'technical', 'ruby': 'technical', 'go': 'technical', 'rust': 'technical',
  'php': 'technical', 'react': 'technical', 'vue': 'technical', 'angular': 'technical',
  'svelte': 'technical', 'node.js': 'technical', 'express': 'technical', 'django': 'technical',
  'flask': 'technical', 'spring': 'technical', 'aws': 'technical', 'azure': 'technical',
  'gcp': 'technical', 'docker': 'technical', 'kubernetes': 'technical', 'graphql': 'technical',
  'rest api': 'technical', 'sql': 'technical', 'mongodb': 'technical', 'postgresql': 'technical',
  'redis': 'technical', 'tensorflow': 'technical', 'pytorch': 'technical',
  'machine learning': 'technical', 'data science': 'technical', 'html': 'technical',
  'css': 'technical', 'tailwind': 'technical', 'sass': 'technical', 'webpack': 'technical',
  'vite': 'technical', 'git': 'technical', 'ci/cd': 'technical', 'devops': 'technical',
  'leadership': 'soft', 'communication': 'soft', 'teamwork': 'soft', 'problem solving': 'soft',
  'critical thinking': 'soft', 'adaptability': 'soft', 'time management': 'soft',
  'creativity': 'soft', 'collaboration': 'soft', 'presentation': 'soft', 'mentoring': 'soft',
  'conflict resolution': 'soft', 'decision making': 'soft', 'project management': 'soft',
  'english': 'language', 'spanish': 'language', 'french': 'language', 'german': 'language',
  'mandarin': 'language', 'japanese': 'language', 'korean': 'language', 'portuguese': 'language',
  'arabic': 'language', 'hindi': 'language', 'italian': 'language', 'russian': 'language',
  'dutch': 'language', 'swedish': 'language', 'polish': 'language', 'turkish': 'language',
  'vs code': 'tool', 'intellij idea': 'tool', 'figma': 'tool', 'adobe xd': 'tool',
  'sketch': 'tool', 'photoshop': 'tool', 'illustrator': 'tool', 'postman': 'tool',
  'jira': 'tool', 'confluence': 'tool', 'slack': 'tool', 'notion': 'tool', 'github': 'tool',
  'gitlab': 'tool', 'bitbucket': 'tool', 'jenkins': 'tool', 'travis ci': 'tool',
  'circleci': 'tool', 'docker desktop': 'tool', 'tableau': 'tool', 'power bi': 'tool',
  'excel': 'tool'
};

export const detectCategory = (skillName: string): 'technical' | 'soft' | 'language' | 'tool' => {
  const normalized = skillName.toLowerCase().trim();
  
  if (SUGGESTED_SKILLS.technical.some(s => s.toLowerCase() === normalized)) {
    return 'technical';
  }
  if (SUGGESTED_SKILLS.soft.some(s => s.toLowerCase() === normalized)) {
    return 'soft';
  }
  if (SUGGESTED_SKILLS.language.some(s => s.toLowerCase() === normalized)) {
    return 'language';
  }
  if (SUGGESTED_SKILLS.tool.some(s => s.toLowerCase() === normalized)) {
    return 'tool';
  }
  
  return AUTO_DETECT_CATEGORY[normalized] || 'technical';
};

export const filterSuggestions = (query: string): string[] => {
  if (!query.trim()) return [];
  
  const normalized = query.toLowerCase().trim();
  return ALL_SKILLS
    .filter(skill => skill.toLowerCase().includes(normalized))
    .slice(0, 8);
};
