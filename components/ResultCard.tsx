import React from 'react';
import type { GeneratedImage } from '../types';

interface ResultCardProps {
  image: GeneratedImage;
}

export const ResultCard: React.FC<ResultCardProps> = ({ image }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.src;
    link.download = `online-fitting-room-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden group">
      <div className="relative aspect-square">
        <img src={image.src} alt={image.prompt} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
          <button
            onClick={handleDownload}
            className="bg-white text-gray-800 font-semibold py-2 px-4 rounded-lg opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-300"
            aria-label={`دانلود تصویر: ${image.prompt}`}
          >
            دانلود
          </button>
        </div>
      </div>
    </div>
  );
};
