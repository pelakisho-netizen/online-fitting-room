import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center my-8" aria-label="در حال بارگذاری">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-500"></div>
      <p className="mr-4 text-lg text-gray-600">لطفا صبر کنید، هوش مصنوعی در حال کار است...</p>
    </div>
  );
};
