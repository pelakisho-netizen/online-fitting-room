import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultCard } from './components/ResultCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import type { GeneratedImage, ImageFile } from './types';
import { generateDressedModelImage } from './services/geminiService';

const App: React.FC = () => {
  const [modelImage, setModelImage] = useState<ImageFile | null>(null);
  const [clothingImage, setClothingImage] = useState<ImageFile | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleReset = useCallback(() => {
    setModelImage(null);
    setClothingImage(null);
    setError(null);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!modelImage || !clothingImage) {
      setError('لطفاً هم عکس مدل و هم عکس لباس را بارگذاری کنید.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const prompt = 'تصویر لباس را بر تن مدل قرار بده. تصویر مدل تصویر اصلی است و لباس باید روی آن قرار بگیرد.';
      const resultImageUrl = await generateDressedModelImage(modelImage.file, clothingImage.file, prompt);
      
      const newImage: GeneratedImage = {
        id: new Date().toISOString(),
        src: resultImageUrl,
        prompt: `مدل با لباس: ${clothingImage.file.name}`,
      };

      setGeneratedImages(prev => [newImage, ...prev]);
      handleReset(); // Clear inputs for the next run
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'خطایی در تولید تصویر رخ داد. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsLoading(false);
    }
  }, [modelImage, clothingImage, handleReset]);

  return (
    <div className="bg-white min-h-screen text-gray-800" style={{ fontFamily: "'Tajawal', sans-serif" }}>
      <Header />
      <main className="container mx-auto p-4 md:p-8 max-w-4xl">
        <div className="bg-gray-50 p-6 rounded-lg shadow-md mb-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <ImageUploader
              title="۱. عکس مدل را بارگذاری کنید"
              image={modelImage}
              onImageSelect={setModelImage}
              disabled={isLoading}
            />
            <ImageUploader
              title="۲. عکس لباس را بارگذاری کنید"
              image={clothingImage}
              onImageSelect={setClothingImage}
              disabled={isLoading}
            />
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleGenerate}
              disabled={isLoading || !modelImage || !clothingImage}
              className="w-full sm:w-auto bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              aria-live="polite"
            >
              {isLoading ? 'در حال ساخت تصویر...' : 'ایجاد تصویر مدل'}
            </button>
            <button
              onClick={handleReset}
              disabled={isLoading}
              className="w-full sm:w-auto bg-gray-200 text-gray-700 font-bold py-3 px-8 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition-colors"
            >
              ریست
            </button>
          </div>
        </div>

        {isLoading && <LoadingSpinner />}
        {error && <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg" role="alert">{error}</div>}

        {generatedImages.length > 0 && (
          <section aria-labelledby="gallery-heading">
            <h2 id="gallery-heading" className="text-2xl font-bold text-center mb-6">تصاویر ساخته شده</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedImages.map(img => (
                <ResultCard key={img.id} image={img} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default App;