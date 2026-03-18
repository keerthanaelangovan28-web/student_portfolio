# Student Portfolio Builder - Specification Document

## 1. Project Overview

**Project Name:** Student Portfolio Builder  
**Type:** Single Page Web Application (React + TypeScript)  
**Core Functionality:** A professional portfolio generator that allows students to create, preview, and export their portfolios as polished PDF documents.  
**Target Users:** Students, recent graduates, and professionals seeking to create impressive portfolios.

---

## 2. UI/UX Specification

### Layout Structure

**Main Layout:**
- Split-screen design on desktop: Form (left 60%) | Live Preview (right 40%)
- Single column on mobile with toggle between Form/Preview
- Fixed header with app branding and action buttons
- Progress stepper showing current form step

**Page Sections:**
- Header (64px height): Logo, Theme Toggle, Reset Button
- Main Content: Form wizard with 6 steps + Live Preview
- Footer (48px): Copyright, Version info

**Responsive Breakpoints:**
- Mobile: <640px (stacked layout, tab navigation)
- Tablet: 640-1024px (2-column with collapsible preview)
- Desktop: >1024px (full split-screen)

### Visual Design

**Color Palette:**
- Primary: #2563EB (Blue-600)
- Primary Hover: #1D4ED8 (Blue-700)
- Secondary: #64748B (Slate-500)
- Success: #10B981 (Emerald-500)
- Error: #EF4444 (Red-500)
- Warning: #F59E0B (Amber-500)
- Background: #F8FAFC (Slate-50)
- Surface: #FFFFFF
- Text Primary: #0F172A (Slate-900)
- Text Secondary: #475569 (Slate-600)
- Border: #E2E8F0 (Slate-200)

**Dark Mode:**
- Background: #0F172A
- Surface: #1E293B
- Text Primary: #F8FAFC
- Text Secondary: #94A3B8
- Border: #334155

**Typography:**
- Font Family: Inter (Google Fonts)
- Headings: 
  - H1: 32px/40px, weight 700
  - H2: 24px/32px, weight 600
  - H3: 20px/28px, weight 600
  - H4: 16px/24px, weight 600
- Body: 14px/20px, weight 400
- Small: 12px/16px, weight 400

**Spacing System (4px base):**
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

**Visual Effects:**
- Border Radius: 8px (inputs), 12px (cards), 16px (modals)
- Shadows:
  - sm: 0 1px 2px rgba(0,0,0,0.05)
  - md: 0 4px 6px rgba(0,0,0,0.1)
  - lg: 0 10px 15px rgba(0,0,0,0.1)
- Transitions: 150ms ease-out (micro), 300ms ease-in-out (macro)

### Components

**Form Components:**
- Text Input: 48px height, 1px border, focus ring
- Textarea: Auto-grow, max 5 lines visible
- Select: Custom dropdown with search
- Checkbox/Radio: Custom styled with animation
- Date Picker: Month/Year selectors
- File Upload: Drag-drop zone with dashed border

**Button Variants:**
- Primary: Blue background, white text
- Secondary: White background, blue border
- Ghost: Transparent, blue text
- Danger: Red variant for delete actions

**Interactive States:**
- Hover: Slight scale (1.02) + shadow increase
- Focus: 2px blue ring with 2px offset
- Active: Scale down (0.98)
- Disabled: 50% opacity, no pointer events
- Loading: Spinner icon + disabled state

**Toast Notifications:**
- Position: Top-right, 16px from edges
- Duration: 4 seconds (auto-dismiss)
- Types: Success (green), Error (red), Warning (amber), Info (blue)

---

## 3. Functionality Specification

### Form Wizard Steps

**Step 1: Personal Information**
- Full Name* (required, 2-50 chars)
- Professional Title* (required, max 100 chars)
- Email* (required, valid format)
- Phone (optional, valid format)
- Location (optional, max 100 chars)
- Bio* (required, 50-500 chars with counter)
- Profile Image Upload (drag-drop, crop, compress)
- Social Links (LinkedIn, GitHub, Website - URL validation)

**Step 2: Education**
- Add/Remove education entries (max 5)
- Fields: Institution*, Degree*, Field of Study*, Start Date*, End Date, Current Toggle, Description
- Auto-sort by date (newest first)
- Empty state with "Add your first education" CTA

**Step 3: Experience**
- Add/Remove experience entries (max 5)
- Fields: Company*, Position*, Start Date*, End Date, Current Toggle, Description*, Achievements (bulleted list)
- Auto-sort by date

**Step 4: Projects**
- Add/Remove project entries (max 6)
- Fields: Title*, Description*, Technologies (tags), Live Link, GitHub Link, Project Image
- Tech tag autocomplete

**Step 5: Skills**
- Interactive tag input with autocomplete
- Categories: Technical, Soft Skills, Languages, Tools
- Proficiency levels: Beginner (1), Intermediate (2), Advanced (3), Expert (4)
- Visual progress bars with animation
- Drag-to-reorder functionality

**Step 6: Review & Export**
- Full preview of all data
- Section-by-section edit buttons
- Export to PDF button
- Share link generation (URL encode)
- JSON export/import

### Core Features

**Auto-Save System:**
- Debounced save (500ms after last change)
- Visual indicator: "Draft saved" with timestamp
- Storage key: 'portfolio-builder-data'
- Version metadata for migration

**Image Processing:**
- Validation: JPG, PNG, WebP only, max 5MB
- Auto-compress if >1MB (target 800x800, 80% quality)
- Circular crop tool with zoom/pan
- Base64 storage (max 2MB for localStorage)
- Fallback: URL input if upload fails

**PDF Generation:**
- A4 format (210mm x 297mm)
- Professional template with proper typography
- Include all sections with visual hierarchy
- Circular profile image (120px)
- Skills as visual progress bars
- "Generated with Student Portfolio Builder" footer
- Fallback: Browser print dialog

**Skill Section:**
- Autocomplete from 100+ tech skills database
- Category auto-detection based on skill name
- Proficiency selector with visual buttons
- Animated progress bars (fill on scroll into view)
- Drag handles for reordering

### Edge Cases Handled

- Invalid localStorage data: Reset with notification
- Storage quota exceeded: Offer JSON export
- Image upload failure: Show URL input fallback
- PDF generation timeout: Cancel and offer print fallback
- Corrupted image: Show placeholder
- Duplicate skills: Merge with highest proficiency
- Empty required fields: Inline validation messages

---

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Clean, modern interface matching Notion/Linear aesthetic
- [ ] Responsive layout works from 320px to 2560px
- [ ] All animations run at 60fps
- [ ] Dark mode toggle functions correctly
- [ ] Print/PDF styles render professionally

### Functional Checkpoints
- [ ] Complete 6-step form flow works end-to-end
- [ ] Data persists across page refreshes
- [ ] Image upload, crop, and preview work correctly
- [ ] PDF exports with all data and images
- [ ] All form validations trigger correctly
- [ ] Skills can be added, reordered, and deleted
- [ ] Toast notifications appear for all actions

### Error Handling Checkpoints
- [ ] Invalid file types show specific error
- [ ] Large images are auto-compressed
- [ ] localStorage errors handled gracefully
- [ ] PDF generation has fallback options
- [ ] No console errors during normal operation
