# Student Portfolio Builder

A production-ready, professional portfolio generator built with React, TypeScript, and Tailwind CSS. Create stunning portfolios with real-time preview, image cropping, skill visualization, and PDF export.

## Features

### Core Features
- **Multi-Step Form Wizard**: 6-step guided form (Personal → Education → Experience → Projects → Skills → Review)
- **Real-Time Preview**: Live preview panel that updates as you type
- **Auto-Save**: Data automatically saves to localStorage to prevent data loss
- **Dark Mode**: Toggle between light and dark themes

### Image Handling
- **Drag & Drop Upload**: Easy image upload with visual feedback
- **Image Cropping**: Circular crop tool with zoom and rotation
- **Auto-Compression**: Images are automatically compressed for optimal storage

### Skills Section
- **Interactive Tag Input**: Add skills with Enter key or comma
- **Autocomplete**: Suggestions from 100+ tech skills database
- **Category Detection**: Auto-detects skill category (Technical, Tools, Languages, Soft Skills)
- **Proficiency Levels**: Visual star ratings (Beginner → Expert)
- **Drag to Reorder**: Rearrange skills with drag and drop

### Export Options
- **PDF Export**: Professional A4 formatted PDF with all sections
- **Share Link**: Generate shareable URL with encoded portfolio data
- **JSON Backup**: Export/import portfolio data as JSON

### Error Handling
- **Error Boundaries**: Graceful error handling without app crashes
- **Validation**: Real-time form validation with helpful error messages
- **Fallbacks**: Multiple fallback mechanisms for PDF generation

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Hook Form** + **Zod** for validation
- **Zustand** for state management
- **html2canvas** + **jsPDF** for PDF generation
- **react-easy-crop** for image cropping
- **browser-image-compression** for image optimization
- **Lucide React** for icons

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Stepper.tsx     # Form wizard navigation
│   ├── PersonalInfoForm.tsx
│   ├── EducationForm.tsx
│   ├── ExperienceForm.tsx
│   ├── ProjectsForm.tsx
│   ├── SkillsForm.tsx
│   ├── ReviewForm.tsx
│   ├── LivePreview.tsx
│   ├── CropModal.tsx
│   └── ErrorBoundary.tsx
├── hooks/
│   └── useToast.tsx   # Toast notification system
├── store/
│   └── portfolioStore.ts  # Zustand state management
├── types/
│   └── portfolio.ts    # TypeScript interfaces
├── utils/
│   ├── imageUtils.ts   # Image processing
│   ├── pdfUtils.ts     # PDF generation
│   └── skills.ts       # Skills database
├── App.tsx            # Main application
└── main.tsx           # Entry point
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License
