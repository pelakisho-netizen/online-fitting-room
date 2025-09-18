import React, { useCallback, useRef } from 'react';
import type { ImageFile } from '../types';

interface ImageUploaderProps {
  title: string;
  image: ImageFile | null;
  onImageSelect: (file: ImageFile | null) => void;
  disabled?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ title, image, onImageSelect, disabled }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect({
        file,
        preview: URL.createObjectURL(file),
      });
    }
  }, [onImageSelect]);

  const handleRemoveImage = useCallback(() => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onImageSelect(null);
  }, [onImageSelect]);

  const handleContainerClick = () => {
    if (!disabled && !image) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold mb-2 text-gray-700">{title}</h3>
      <div
        onClick={handleContainerClick}
        className={`relative w-full aspect-square border-2 border-dashed rounded-lg flex items-center justify-center text-gray-400 transition-colors ${
          !image && !disabled ? 'cursor-pointer hover:border-indigo-500 hover:bg-indigo-50' : ''
        } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
        aria-label={image ? `تصویر انتخاب شده: ${image.file.name}` : `برای انتخاب تصویر کلیک کنید: ${title}`}
      >
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          disabled={disabled}
        />
        {image ? (
          <>
            <img src={image.preview} alt="پیش‌نمایش" className="object-cover w-full h-full rounded-lg" />
            {!disabled && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveImage();
                }}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 shadow-md hover:bg-red-600 transition-colors"
                aria-label="حذف تصویر"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </>
        ) : (
          <div className="text-center p-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="mt-2 text-sm">برای انتخاب کلیک کنید</p>
          </div>
        )}
      </div>
    </div>
  );
};