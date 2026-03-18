import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import type { PortfolioData } from '../types/portfolio';

const PDF_COLORS = {
  primary: '#2563eb',
  text: '#1e293b',
  textLight: '#64748b',
  border: '#e2e8f0',
  background: '#ffffff',
};

const formatDate = (dateStr: string): string => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

export const generatePDF = async (
  data: PortfolioData,
  onProgress?: (progress: number) => void
): Promise<Blob | null> => {
  try {
    onProgress?.(10);
    
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.width = '794px';
    container.style.minHeight = '1123px';
    container.style.padding = '40px';
    container.style.background = PDF_COLORS.background;
    container.style.fontFamily = 'Inter, system-ui, sans-serif';
    container.style.color = PDF_COLORS.text;
    container.style.fontSize = '12px';
    container.style.lineHeight = '1.5';
    
    const headerHtml = buildHeader(data);
    const skillsHtml = buildSkills(data);
    const educationHtml = buildEducation(data);
    const experienceHtml = buildExperience(data);
    const projectsHtml = buildProjects(data);
    
    container.innerHTML = `
      <div style="display: flex; gap: 30px;">
        <div style="width: 220px; flex-shrink: 0;">
          ${skillsHtml}
        </div>
        <div style="flex: 1;">
          ${headerHtml}
          ${educationHtml}
          ${experienceHtml}
          ${projectsHtml}
        </div>
      </div>
      <div style="position: absolute; bottom: 20px; left: 40px; right: 40px; text-align: center; font-size: 10px; color: ${PDF_COLORS.textLight}; border-top: 1px solid ${PDF_COLORS.border}; padding-top: 10px;">
        Generated with Student Portfolio Builder
      </div>
    `;
    
    document.body.appendChild(container);
    
    onProgress?.(50);
    
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
    });
    
    document.body.removeChild(container);
    
    onProgress?.(80);
    
    const imgData = canvas.toDataURL('image/jpeg', 1.0);
    
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
    
    onProgress?.(100);
    
    return pdf.output('blob');
  } catch (error) {
    console.error('PDF generation failed:', error);
    return null;
  }
};

const buildHeader = (data: PortfolioData): string => {
  const { personal } = data;
  const profileImage = personal.profileImage 
    ? `<img src="${personal.profileImage}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; margin-bottom: 16px;" />`
    : '';
  
  return `
    <div style="margin-bottom: 24px;">
      ${profileImage}
      <h1 style="font-size: 24px; font-weight: 700; margin: 0 0 4px; color: ${PDF_COLORS.text};">${personal.fullName || 'Your Name'}</h1>
      <p style="font-size: 14px; color: ${PDF_COLORS.primary}; margin: 0 0 12px; font-weight: 500;">${personal.title || 'Professional Title'}</p>
      <div style="font-size: 11px; color: ${PDF_COLORS.textLight}; line-height: 1.6;">
        ${personal.email ? `<div>✉ ${personal.email}</div>` : ''}
        ${personal.phone ? `<div>📞 ${personal.phone}</div>` : ''}
        ${personal.location ? `<div>📍 ${personal.location}</div>` : ''}
      </div>
      ${personal.bio ? `<p style="margin-top: 12px; font-size: 11px; color: ${PDF_COLORS.textLight};">${personal.bio}</p>` : ''}
      ${Object.values(personal.socialLinks).some(v => v) ? `
        <div style="margin-top: 12px; font-size: 10px;">
          ${personal.socialLinks.linkedin ? `<span style="margin-right: 12px; color: ${PDF_COLORS.primary};">LinkedIn</span>` : ''}
          ${personal.socialLinks.github ? `<span style="margin-right: 12px; color: ${PDF_COLORS.primary};">GitHub</span>` : ''}
          ${personal.socialLinks.website ? `<span style="color: ${PDF_COLORS.primary};">Website</span>` : ''}
        </div>
      ` : ''}
    </div>
  `;
};

const buildSkills = (data: PortfolioData): string => {
  if (data.skills.length === 0) return '';
  
  const categories = {
    technical: data.skills.filter(s => s.category === 'technical'),
    soft: data.skills.filter(s => s.category === 'soft'),
    language: data.skills.filter(s => s.category === 'language'),
    tool: data.skills.filter(s => s.category === 'tool'),
  };
  
  const buildCategorySection = (title: string, skills: typeof data.skills) => {
    if (skills.length === 0) return '';
    return `
      <div style="margin-bottom: 16px;">
        <h3 style="font-size: 11px; font-weight: 600; color: ${PDF_COLORS.text}; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.5px;">${title}</h3>
        ${skills.map(skill => `
          <div style="margin-bottom: 6px;">
            <div style="display: flex; justify-content: space-between; font-size: 10px; margin-bottom: 2px;">
              <span style="color: ${PDF_COLORS.text};">${skill.name}</span>
            </div>
            <div style="height: 4px; background: ${PDF_COLORS.border}; border-radius: 2px; overflow: hidden;">
              <div style="height: 100%; width: ${skill.proficiency * 25}%; background: ${PDF_COLORS.primary}; border-radius: 2px;"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  };
  
  return `
    <div style="background: #f8fafc; padding: 16px; border-radius: 8px;">
      <h2 style="font-size: 14px; font-weight: 600; margin: 0 0 16px; color: ${PDF_COLORS.text};">Skills</h2>
      ${buildCategorySection('Technical', categories.technical)}
      ${buildCategorySection('Tools', categories.tool)}
      ${buildCategorySection('Languages', categories.language)}
      ${buildCategorySection('Soft Skills', categories.soft)}
    </div>
  `;
};

const buildEducation = (data: PortfolioData): string => {
  if (data.education.length === 0) return '';
  
  return `
    <div style="margin-bottom: 24px;">
      <h2 style="font-size: 14px; font-weight: 600; margin: 0 0 12px; color: ${PDF_COLORS.text}; border-bottom: 2px solid ${PDF_COLORS.primary}; padding-bottom: 6px;">Education</h2>
      ${data.education.map(edu => `
        <div style="margin-bottom: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: baseline;">
            <h3 style="font-size: 12px; font-weight: 600; margin: 0; color: ${PDF_COLORS.text};">${edu.institution}</h3>
            <span style="font-size: 10px; color: ${PDF_COLORS.textLight};">${formatDate(edu.startDate)} - ${edu.current ? 'Present' : formatDate(edu.endDate || '')}</span>
          </div>
          <p style="font-size: 11px; color: ${PDF_COLORS.primary}; margin: 2px 0;">${edu.degree}${edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</p>
          ${edu.description ? `<p style="font-size: 10px; color: ${PDF_COLORS.textLight}; margin: 4px 0 0;">${edu.description}</p>` : ''}
        </div>
      `).join('')}
    </div>
  `;
};

const buildExperience = (data: PortfolioData): string => {
  if (data.experience.length === 0) return '';
  
  return `
    <div style="margin-bottom: 24px;">
      <h2 style="font-size: 14px; font-weight: 600; margin: 0 0 12px; color: ${PDF_COLORS.text}; border-bottom: 2px solid ${PDF_COLORS.primary}; padding-bottom: 6px;">Experience</h2>
      ${data.experience.map(exp => `
        <div style="margin-bottom: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: baseline;">
            <h3 style="font-size: 12px; font-weight: 600; margin: 0; color: ${PDF_COLORS.text};">${exp.company}</h3>
            <span style="font-size: 10px; color: ${PDF_COLORS.textLight};">${formatDate(exp.startDate)} - ${exp.current ? 'Present' : formatDate(exp.endDate || '')}</span>
          </div>
          <p style="font-size: 11px; color: ${PDF_COLORS.primary}; margin: 2px 0;">${exp.position}</p>
          ${exp.description ? `<p style="font-size: 10px; color: ${PDF_COLORS.textLight}; margin: 4px 0 0;">${exp.description}</p>` : ''}
          ${exp.achievements.length > 0 ? `
            <ul style="font-size: 10px; color: ${PDF_COLORS.textLight}; margin: 4px 0 0; padding-left: 16px;">
              ${exp.achievements.map(a => `<li style="margin-bottom: 2px;">${a}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
};

const buildProjects = (data: PortfolioData): string => {
  if (data.projects.length === 0) return '';
  
  return `
    <div style="margin-bottom: 24px;">
      <h2 style="font-size: 14px; font-weight: 600; margin: 0 0 12px; color: ${PDF_COLORS.text}; border-bottom: 2px solid ${PDF_COLORS.primary}; padding-bottom: 6px;">Projects</h2>
      ${data.projects.map(proj => `
        <div style="margin-bottom: 12px;">
          <h3 style="font-size: 12px; font-weight: 600; margin: 0; color: ${PDF_COLORS.text};">${proj.title}</h3>
          ${proj.technologies.length > 0 ? `
            <p style="font-size: 10px; color: ${PDF_COLORS.primary}; margin: 4px 0;">${proj.technologies.join(' • ')}</p>
          ` : ''}
          ${proj.description ? `<p style="font-size: 10px; color: ${PDF_COLORS.textLight}; margin: 4px 0 0;">${proj.description}</p>` : ''}
        </div>
      `).join('')}
    </div>
  `;
};

export const downloadPDF = async (
  data: PortfolioData,
  onProgress?: (progress: number) => void
): Promise<boolean> => {
  const blob = await generatePDF(data, onProgress);
  
  if (!blob) {
    return false;
  }
  
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const fileName = data.personal.fullName 
    ? `${data.personal.fullName.replace(/\s+/g, '_')}_Portfolio.pdf`
    : 'Portfolio.pdf';
  link.download = fileName;
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
  
  return true;
};

export const fallbackPrint = (): void => {
  window.print();
};
