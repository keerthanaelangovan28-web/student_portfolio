import imageCompression from 'browser-image-compression';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_STORAGE_SIZE = 2 * 1024 * 1024; // 2MB for localStorage
const TARGET_DIMENSIONS = 800;
const COMPRESSION_QUALITY = 0.8;

export interface ImageProcessResult {
  success: boolean;
  data?: string;
  error?: string;
}

export const validateImageFile = (file: File): string | null => {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  
  if (!validTypes.includes(file.type)) {
    return 'Invalid file type. Please upload a JPG, PNG, or WebP image.';
  }
  
  if (file.size > MAX_IMAGE_SIZE) {
    return 'File too large. Maximum size is 5MB.';
  }
  
  return null;
};

export const compressImage = async (file: File): Promise<ImageProcessResult> => {
  try {
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: TARGET_DIMENSIONS,
      useWebWorker: true,
      initialQuality: COMPRESSION_QUALITY,
    };
    
    const compressedFile = await imageCompression(file, options);
    const base64 = await fileToBase64(compressedFile);
    
    if (base64.length > MAX_STORAGE_SIZE) {
      return {
        success: false,
        error: 'Image is still too large after compression. Please use a smaller image.',
      };
    }
    
    return {
      success: true,
      data: base64,
    };
  } catch (error) {
    console.error('Image compression failed:', error);
    return {
      success: false,
      error: 'Failed to compress image. Please try a different image.',
    };
  }
};

export const processImage = async (file: File): Promise<ImageProcessResult> => {
  const validationError = validateImageFile(file);
  if (validationError) {
    return { success: false, error: validationError };
  }
  
  if (file.size > 1024 * 1024) {
    return compressImage(file);
  }
  
  try {
    const base64 = await fileToBase64(file);
    
    if (base64.length > MAX_STORAGE_SIZE) {
      return compressImage(file);
    }
    
    return {
      success: true,
      data: base64,
    };
  } catch (error) {
    console.error('Image processing failed:', error);
    return {
      success: false,
      error: 'Failed to process image. Please try a different image.',
    };
  }
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

export const createCroppedImage = (
  imageSrc: string,
  pixelCrop: { x: number; y: number; width: number; height: number }
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = imageSrc;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('No 2d context'));
        return;
      }
      
      canvas.width = pixelCrop.width;
      canvas.height = pixelCrop.height;
      
      ctx.drawImage(
        img,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
      );
      
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Canvas is empty'));
            return;
          }
          
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        },
        'image/jpeg',
        COMPRESSION_QUALITY
      );
    };
    
    img.onerror = reject;
  });
};

export const createCircularImage = async (imageSrc: string, size: number): Promise<string> => {
  try {
    const img = await loadImage(imageSrc);
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      throw new Error('No 2d context');
    }
    
    canvas.width = size;
    canvas.height = size;
    
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    
    const minDim = Math.min(img.width, img.height);
    const sx = (img.width - minDim) / 2;
    const sy = (img.height - minDim) / 2;
    
    ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
    
    return canvas.toDataURL('image/jpeg', 0.9);
  } catch (error) {
    console.error('Failed to create circular image:', error);
    return imageSrc;
  }
};
