import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { 
  PortfolioData, 
  EducationEntry, 
  ExperienceEntry, 
  ProjectEntry, 
  SkillEntry,
  PersonalInfo 
} from '../types/portfolio';
import { DEFAULT_PORTFOLIO_DATA } from '../types/portfolio';
import { v4 as uuidv4 } from 'uuid';

interface PortfolioStore {
  data: PortfolioData;
  currentStep: number;
  isDarkMode: boolean;
  isSaving: boolean;
  lastSaved: string | null;
  
  setCurrentStep: (step: number) => void;
  toggleDarkMode: () => void;
  
  updatePersonal: (personal: Partial<PersonalInfo>) => void;
  
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<EducationEntry>) => void;
  removeEducation: (id: string) => void;
  
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<ExperienceEntry>) => void;
  removeExperience: (id: string) => void;
  
  addProject: () => void;
  updateProject: (id: string, data: Partial<ProjectEntry>) => void;
  removeProject: (id: string) => void;
  
  addSkill: (skill: Omit<SkillEntry, 'id'>) => void;
  updateSkill: (id: string, data: Partial<SkillEntry>) => void;
  removeSkill: (id: string) => void;
  reorderSkills: (fromIndex: number, toIndex: number) => void;
  
  resetData: () => void;
  setSaving: (isSaving: boolean) => void;
  setLastSaved: (timestamp: string) => void;
}

const validateAndRepairData = (data: unknown): PortfolioData => {
  if (!data || typeof data !== 'object') {
    return DEFAULT_PORTFOLIO_DATA;
  }
  
  const d = data as Record<string, unknown>;
  
  if (!d.metadata || typeof d.metadata !== 'object') {
    d.metadata = DEFAULT_PORTFOLIO_DATA.metadata;
  }
  
  if (!d.personal || typeof d.personal !== 'object') {
    d.personal = DEFAULT_PORTFOLIO_DATA.personal;
  }
  
  if (!Array.isArray(d.education)) {
    d.education = [];
  }
  
  if (!Array.isArray(d.experience)) {
    d.experience = [];
  }
  
  if (!Array.isArray(d.projects)) {
    d.projects = [];
  }
  
  if (!Array.isArray(d.skills)) {
    d.skills = [];
  }
  
  return data as PortfolioData;
};

const safeStorage = {
  getItem: (name: string): string | null => {
    try {
      return localStorage.getItem(name);
    } catch {
      console.warn('localStorage.getItem failed');
      return null;
    }
  },
  setItem: (name: string, value: string): void => {
    try {
      localStorage.setItem(name, value);
    } catch (error) {
      console.error('localStorage.setItem failed:', error);
      throw error;
    }
  },
  removeItem: (name: string): void => {
    try {
      localStorage.removeItem(name);
    } catch {
      console.warn('localStorage.removeItem failed');
    }
  },
};

export const usePortfolioStore = create<PortfolioStore>()(
  persist(
    (set, get) => ({
      data: DEFAULT_PORTFOLIO_DATA,
      currentStep: 0,
      isDarkMode: false,
      isSaving: false,
      lastSaved: null,

      setCurrentStep: (step) => set({ currentStep: step }),
      
      toggleDarkMode: () => {
        const newMode = !get().isDarkMode;
        set({ isDarkMode: newMode });
        if (newMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      updatePersonal: (personal) => set((state) => ({
        data: {
          ...state.data,
          personal: { ...state.data.personal, ...personal },
          metadata: {
            ...state.data.metadata,
            lastSaved: new Date().toISOString(),
          },
        },
      })),

      addEducation: () => {
        const newEducation: EducationEntry = {
          id: uuidv4(),
          institution: '',
          degree: '',
          fieldOfStudy: '',
          startDate: '',
          current: false,
        };
        set((state) => ({
          data: {
            ...state.data,
            education: [...state.data.education, newEducation],
          },
        }));
      },

      updateEducation: (id, data) => set((state) => ({
        data: {
          ...state.data,
          education: state.data.education.map((edu) =>
            edu.id === id ? { ...edu, ...data } : edu
          ),
        },
      })),

      removeEducation: (id) => set((state) => ({
        data: {
          ...state.data,
          education: state.data.education.filter((edu) => edu.id !== id),
        },
      })),

      addExperience: () => {
        const newExperience: ExperienceEntry = {
          id: uuidv4(),
          company: '',
          position: '',
          startDate: '',
          current: false,
          description: '',
          achievements: [],
        };
        set((state) => ({
          data: {
            ...state.data,
            experience: [...state.data.experience, newExperience],
          },
        }));
      },

      updateExperience: (id, data) => set((state) => ({
        data: {
          ...state.data,
          experience: state.data.experience.map((exp) =>
            exp.id === id ? { ...exp, ...data } : exp
          ),
        },
      })),

      removeExperience: (id) => set((state) => ({
        data: {
          ...state.data,
          experience: state.data.experience.filter((exp) => exp.id !== id),
        },
      })),

      addProject: () => {
        const newProject: ProjectEntry = {
          id: uuidv4(),
          title: '',
          description: '',
          technologies: [],
        };
        set((state) => ({
          data: {
            ...state.data,
            projects: [...state.data.projects, newProject],
          },
        }));
      },

      updateProject: (id, data) => set((state) => ({
        data: {
          ...state.data,
          projects: state.data.projects.map((proj) =>
            proj.id === id ? { ...proj, ...data } : proj
          ),
        },
      })),

      removeProject: (id) => set((state) => ({
        data: {
          ...state.data,
          projects: state.data.projects.filter((proj) => proj.id !== id),
        },
      })),

      addSkill: (skill) => {
        const existingSkill = get().data.skills.find(
          (s) => s.name.toLowerCase() === skill.name.toLowerCase()
        );
        
        if (existingSkill) {
          if (skill.proficiency > existingSkill.proficiency) {
            set((state) => ({
              data: {
                ...state.data,
                skills: state.data.skills.map((s) =>
                  s.id === existingSkill.id ? { ...s, proficiency: skill.proficiency } : s
                ),
              },
            }));
          }
          return;
        }

        const newSkill: SkillEntry = {
          id: uuidv4(),
          ...skill,
        };
        set((state) => ({
          data: {
            ...state.data,
            skills: [...state.data.skills, newSkill],
          },
        }));
      },

      updateSkill: (id, data) => set((state) => ({
        data: {
          ...state.data,
          skills: state.data.skills.map((skill) =>
            skill.id === id ? { ...skill, ...data } : skill
          ),
        },
      })),

      removeSkill: (id) => set((state) => ({
        data: {
          ...state.data,
          skills: state.data.skills.filter((skill) => skill.id !== id),
        },
      })),

      reorderSkills: (fromIndex, toIndex) => set((state) => {
        const skills = [...state.data.skills];
        const [removed] = skills.splice(fromIndex, 1);
        skills.splice(toIndex, 0, removed);
        return {
          data: {
            ...state.data,
            skills,
          },
        };
      }),

      resetData: () => set({ 
        data: DEFAULT_PORTFOLIO_DATA, 
        currentStep: 0,
        lastSaved: null,
      }),
      
      setSaving: (isSaving) => set({ isSaving }),
      setLastSaved: (timestamp) => set({ lastSaved: timestamp }),
    }),
    {
      name: 'portfolio-builder-data',
      storage: createJSONStorage(() => safeStorage),
      partialize: (state) => ({ 
        data: validateAndRepairData(state.data),
        isDarkMode: state.isDarkMode,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.isDarkMode) {
          document.documentElement.classList.add('dark');
        }
      },
    }
  )
);
