import { useState, useRef, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, X, Link } from 'lucide-react';
import { usePortfolioStore } from '../store/portfolioStore';
import { useToast } from '../hooks/useToast';
import { processImage, createCroppedImage } from '../utils/imageUtils';
import CropModal from './CropModal';

const personalSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be less than 50 characters'),
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  location: z.string().max(100, 'Location must be less than 100 characters').optional(),
  bio: z.string()
    .min(50, 'Bio must be at least 50 characters')
    .max(500, 'Bio must be less than 500 characters'),
  linkedin: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  github: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  website: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
});

type PersonalFormData = z.infer<typeof personalSchema>;

export const PersonalInfoForm: React.FC = () => {
  const { data, updatePersonal } = usePortfolioStore();
  const { addToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCropModal, setShowCropModal] = useState(false);
  const [cropImage, setCropImage] = useState<string | null>(null);
  const [tempImageFile, setTempImageFile] = useState<File | null>(null);

  const { register, handleSubmit, formState: { errors }, watch } = useForm<PersonalFormData>({
    resolver: zodResolver(personalSchema),
    defaultValues: {
      fullName: data.personal.fullName,
      title: data.personal.title,
      email: data.personal.email,
      phone: data.personal.phone || '',
      location: data.personal.location || '',
      bio: data.personal.bio,
      linkedin: data.personal.socialLinks.linkedin || '',
      github: data.personal.socialLinks.github || '',
      website: data.personal.socialLinks.website || '',
    },
  });

  const bioValue = watch('bio');

  const onSubmit = (formData: PersonalFormData) => {
    updatePersonal({
      fullName: formData.fullName,
      title: formData.title,
      email: formData.email,
      phone: formData.phone,
      location: formData.location,
      bio: formData.bio,
      socialLinks: {
        linkedin: formData.linkedin,
        github: formData.github,
        website: formData.website,
      },
    });
  };

  const handleFileSelect = async (file: File) => {
    setIsProcessing(true);
    
    try {
      const result = await processImage(file);
      
      if (result.success && result.data) {
        setCropImage(result.data);
        setTempImageFile(file);
        setShowCropModal(true);
      } else {
        addToast('error', result.error || 'Failed to process image');
      }
    } catch (error) {
      addToast('error', 'Failed to process image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCropComplete = async (croppedAreaPixels: { x: number; y: number; width: number; height: number }) => {
    if (!cropImage || !tempImageFile) return;

    setIsProcessing(true);
    
    try {
      const croppedImage = await createCroppedImage(cropImage, croppedAreaPixels);
      updatePersonal({ profileImage: croppedImage });
      addToast('success', 'Profile image updated');
      setShowCropModal(false);
      setCropImage(null);
      setTempImageFile(null);
    } catch (error) {
      addToast('error', 'Failed to crop image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      await handleFileSelect(file);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleRemoveImage = () => {
    updatePersonal({ profileImage: undefined });
    addToast('info', 'Profile image removed');
  };

  return (
    <form onChange={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="label">Profile Image</label>
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => !data.personal.profileImage && fileInputRef.current?.click()}
          className={`
            relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer
            transition-all duration-200
            ${isDragging 
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
              : 'border-slate-300 dark:border-slate-600 hover:border-primary-400'
            }
            ${data.personal.profileImage ? 'border-solid' : ''}
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
            className="hidden"
          />
          
          {isProcessing ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-slate-500">Processing image...</p>
            </div>
          ) : data.personal.profileImage ? (
            <div className="relative inline-block">
              <img
                src={data.personal.profileImage}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover mx-auto"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveImage();
                }}
                className="absolute top-0 right-0 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <Upload className="w-8 h-8 text-slate-400" />
              </div>
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-300">
                  Drop your image here or click to upload
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  JPG, PNG or WebP (max 5MB)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="label">Full Name *</label>
          <input
            {...register('fullName')}
            id="fullName"
            type="text"
            className={`input ${errors.fullName ? 'input-error' : ''}`}
            placeholder="John Doe"
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="title" className="label">Professional Title *</label>
          <input
            {...register('title')}
            id="title"
            type="text"
            className={`input ${errors.title ? 'input-error' : ''}`}
            placeholder="Full Stack Developer"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="label">Email *</label>
          <input
            {...register('email')}
            id="email"
            type="email"
            className={`input ${errors.email ? 'input-error' : ''}`}
            placeholder="john@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="label">Phone</label>
          <input
            {...register('phone')}
            id="phone"
            type="tel"
            className="input"
            placeholder="+1 (555) 123-4567"
          />
        </div>
      </div>

      <div>
        <label htmlFor="location" className="label">Location</label>
        <input
          {...register('location')}
          id="location"
          type="text"
          className="input"
          placeholder="San Francisco, CA"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-1.5">
          <label htmlFor="bio" className="label mb-0">Bio *</label>
          <span className={`text-xs ${bioValue?.length > 500 ? 'text-red-500' : 'text-slate-400'}`}>
            {bioValue?.length || 0}/500
          </span>
        </div>
        <textarea
          {...register('bio')}
          id="bio"
          rows={4}
          className={`input resize-none ${errors.bio ? 'input-error' : ''}`}
          placeholder="Write a brief professional bio highlighting your background and goals..."
        />
        {errors.bio && (
          <p className="mt-1 text-sm text-red-500">{errors.bio.message}</p>
        )}
      </div>

      <div>
        <label className="label">Social Links</label>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0077b5] flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </div>
            <input
              {...register('linkedin')}
              type="url"
              className="input flex-1"
              placeholder="LinkedIn URL"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#333] dark:bg-white flex items-center justify-center">
              <svg className="w-5 h-5 text-white dark:text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </div>
            <input
              {...register('github')}
              type="url"
              className="input flex-1"
              placeholder="GitHub URL"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-600 flex items-center justify-center">
              <Link className="w-5 h-5 text-white" />
            </div>
            <input
              {...register('website')}
              type="url"
              className="input flex-1"
              placeholder="Personal Website"
            />
          </div>
        </div>
      </div>

      {showCropModal && cropImage && (
        <CropModal
          image={cropImage}
          onCrop={handleCropComplete}
          onClose={() => {
            setShowCropModal(false);
            setCropImage(null);
            setTempImageFile(null);
          }}
        />
      )}
    </form>
  );
};
