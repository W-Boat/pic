/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useCallback, useRef, useEffect } from 'react';
import ReactCrop, { type Crop, type PixelCrop } from 'react-image-crop';
import { generateEditedImage, generateFilteredImage, generateAdjustedImage } from './services/geminiService';
import Header from './components/Header';
import Spinner from './components/Spinner';
import FilterPanel from './components/FilterPanel';
import AdjustmentPanel from './components/AdjustmentPanel';
import CropPanel from './components/CropPanel';
import { UndoIcon, RedoIcon, EyeIcon, UploadIcon, BullseyeIcon } from './components/icons';
import StartScreen from './components/StartScreen';
import ImageGenerator from './components/ImageGenerator';
import { useLanguage } from './contexts/LanguageContext';

// Helper to convert a data URL string to a File object
const dataURLtoFile = (dataurl: string, filename: string): File => {
    const arr = dataurl.split(',');
    if (arr.length < 2) throw new Error("Invalid data URL");
    const mimeMatch = arr[0].match(/:(.*?);/);
    if (!mimeMatch || !mimeMatch[1]) throw new Error("Could not parse MIME type from data URL");

    const mime = mimeMatch[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while(n--){
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, {type:mime});
}

type Tab = 'retouch' | 'adjust' | 'filters' | 'crop';
type TabTranslationKey = 'tabRetouch' | 'tabAdjust' | 'tabFilters' | 'tabCrop';
export type AppMode = 'editor' | 'generator';


const App: React.FC = () => {
  const [history, setHistory] = useState<File[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [editHotspot, setEditHotspot] = useState<{ x: number, y: number } | null>(null);
  const [displayHotspot, setDisplayHotspot] = useState<{ x: number, y: number } | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('retouch');
  
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [aspect, setAspect] = useState<number | undefined>();
  const [isComparing, setIsComparing] = useState<boolean>(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const { t } = useLanguage();
  const [activeMode, setActiveMode] = useState<AppMode>('editor');

  const currentImage = history[historyIndex] ?? null;
  const originalImage = history[0] ?? null;

  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);

  // Effect to create and revoke object URLs safely for the current image
  useEffect(() => {
    if (currentImage) {
      const url = URL.createObjectURL(currentImage);
      setCurrentImageUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setCurrentImageUrl(null);
    }
  }, [currentImage]);
  
  // Effect to create and revoke object URLs safely for the original image
  useEffect(() => {
    if (originalImage) {
      const url = URL.createObjectURL(originalImage);
      setOriginalImageUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setOriginalImageUrl(null);
    }
  }, [originalImage]);


  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const addImageToHistory = useCallback((newImageFile: File) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newImageFile);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    // Reset transient states after an action
    setCrop(undefined);
    setCompletedCrop(undefined);
  }, [history, historyIndex]);

  const handleImageUpload = useCallback((file: File) => {
    setError(null);
    setHistory([file]);
    setHistoryIndex(0);
    setEditHotspot(null);
    setDisplayHotspot(null);
    setActiveTab('retouch');
    setCrop(undefined);
    setCompletedCrop(undefined);
  }, []);

  const handleGenerate = useCallback(async (currentPrompt: string, image: File, hotspot: { x: number, y: number } | null) => {
    if (!image) {
      setError(t('errorNoImage'));
      return;
    }
    if (!currentPrompt) {
      setError(t('errorNoPrompt'));
      return;
    }
    if (!hotspot) {
      setError(t('errorNoHotspot'));
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const editedImageB64 = await generateEditedImage(image, currentPrompt, hotspot);
      const newImageFile = dataURLtoFile(editedImageB64, `edited-${Date.now()}.png`);
      addImageToHistory(newImageFile);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setIsLoading(false);
      setPrompt('');
      setEditHotspot(null);
      setDisplayHotspot(null);
    }
  }, [addImageToHistory, t]);

  const handleApplyFilter = useCallback(async (filterPrompt: string) => {
    if (!currentImage) {
      setError(t('errorFilterNoImage'));
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const filteredImageB64 = await generateFilteredImage(currentImage, filterPrompt);
      const newImageFile = dataURLtoFile(filteredImageB64, `filtered-${Date.now()}.png`);
      addImageToHistory(newImageFile);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setIsLoading(false);
    }
  }, [currentImage, addImageToHistory, t]);
  
  const handleApplyAdjustment = useCallback(async (adjustmentPrompt: string) => {
    if (!currentImage) {
        setError(t('errorAdjustNoImage'));
        return;
    }
    setIsLoading(true);
    setError(null);
    try {
        const adjustedImageB64 = await generateAdjustedImage(currentImage, adjustmentPrompt);
        const newImageFile = dataURLtoFile(adjustedImageB64, `adjusted-${Date.now()}.png`);
        addImageToHistory(newImageFile);
    } catch (e) {
        console.error(e);
        setError(e instanceof Error ? e.message : String(e));
    } finally {
        setIsLoading(false);
    }
  }, [currentImage, addImageToHistory, t]);


  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (activeTab !== 'retouch' || isLoading) return;
    const img = e.currentTarget;
    const rect = img.getBoundingClientRect();
    const scaleX = img.naturalWidth / rect.width;
    const scaleY = img.naturalHeight / rect.height;
    
    const x = Math.round((e.clientX - rect.left) * scaleX);
    const y = Math.round((e.clientY - rect.top) * scaleY);

    const displayX = e.clientX - rect.left;
    const displayY = e.clientY - rect.top;

    setEditHotspot({ x, y });
    setDisplayHotspot({ x: displayX, y: displayY });
    setPrompt('');
  };

  const undo = () => canUndo && setHistoryIndex(historyIndex - 1);
  const redo = () => canRedo && setHistoryIndex(historyIndex + 1);
  const reset = () => {
    setHistory(history.length > 0 ? [history[0]] : []);
    setHistoryIndex(history.length > 0 ? 0 : -1);
    setError(null);
  };

  const getCroppedImg = (): Promise<File | null> => {
    return new Promise((resolve) => {
      const image = imgRef.current;
      if (!image || !completedCrop) {
        setError(t('errorCropSelection'));
        resolve(null);
        return;
      }
  
      const canvas = document.createElement('canvas');
      const scaleX = image.naturalWidth / image.width;
      const scaleY = image.naturalHeight / image.height;
      canvas.width = completedCrop.width * scaleX;
      canvas.height = completedCrop.height * scaleY;
      const ctx = canvas.getContext('2d');
  
      if (!ctx) {
        setError(t('errorCropProcess'));
        resolve(null);
        return;
      }
  
      ctx.drawImage(
        image,
        completedCrop.x * scaleX,
        completedCrop.y * scaleY,
        completedCrop.width * scaleX,
        completedCrop.height * scaleY,
        0,
        0,
        canvas.width,
        canvas.height
      );
  
      canvas.toBlob((blob) => {
        if (!blob) {
            setError(t('errorCropProcess'));
            resolve(null);
            return;
        }
        const file = new File([blob], `cropped-${Date.now()}.png`, { type: 'image/png' });
        resolve(file);
      }, 'image/png');
    });
  }

  const handleApplyCrop = async () => {
    const croppedImageFile = await getCroppedImg();
    if (croppedImageFile) {
        addImageToHistory(croppedImageFile);
    }
  };

  const handleDownload = () => {
    if (currentImageUrl) {
      const link = document.createElement('a');
      link.href = currentImageUrl;
      link.download = `pixshop-edit-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const TABS: { id: Tab, nameKey: TabTranslationKey }[] = [
    { id: 'retouch', nameKey: 'tabRetouch' },
    { id: 'crop', nameKey: 'tabCrop' },
    { id: 'adjust', nameKey: 'tabAdjust' },
    { id: 'filters', nameKey: 'tabFilters' },
  ];

  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab);
    setEditHotspot(null);
    setDisplayHotspot(null);
    setCrop(undefined);
    setCompletedCrop(undefined);
  }

  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col">
      <Header activeMode={activeMode} setActiveMode={setActiveMode} />
        {activeMode === 'generator' ? (
          <div className="flex-grow flex items-start justify-center p-4 pt-8">
            <ImageGenerator />
          </div>
        ) : (
          <>
            {!currentImage ? (
              <div className="flex-grow flex items-center justify-center p-4">
                <StartScreen onFileSelect={(files) => files && files.length > 0 && handleImageUpload(files[0])} />
              </div>
            ) : (
              <main className="flex-grow flex flex-col lg:flex-row gap-4 p-4 lg:p-6 overflow-hidden">
                <div className="w-full lg:w-1/4 flex flex-col gap-4">
                  
                  {/* BOTTOM BUTTONS */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                    <button onClick={undo} disabled={!canUndo || isLoading} className="flex items-center justify-center gap-2 bg-white/10 text-gray-200 font-semibold p-3 rounded-md transition-all hover:bg-white/20 active:scale-95 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                      <UndoIcon className="w-4 h-4" /> {t('undo')}
                    </button>
                    <button onClick={redo} disabled={!canRedo || isLoading} className="flex items-center justify-center gap-2 bg-white/10 text-gray-200 font-semibold p-3 rounded-md transition-all hover:bg-white/20 active:scale-95 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                      <RedoIcon className="w-4 h-4" /> {t('redo')}
                    </button>
                    <button 
                        onMouseDown={() => setIsComparing(true)}
                        onMouseUp={() => setIsComparing(false)}
                        onMouseLeave={() => setIsComparing(false)}
                        onTouchStart={() => setIsComparing(true)}
                        onTouchEnd={() => setIsComparing(false)}
                        disabled={!originalImage || isLoading} 
                        className="group relative flex items-center justify-center gap-2 bg-white/10 text-gray-200 font-semibold p-3 rounded-md transition-all hover:bg-white/20 active:scale-95 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label={t('compareTooltip')}
                      >
                      <EyeIcon className="w-4 h-4" /> {t('compare')}
                      <span className="absolute bottom-full mb-2 w-max bg-gray-900 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {t('compareTooltip')}
                      </span>
                    </button>
                    <button onClick={reset} disabled={!originalImage || isLoading} className="flex items-center justify-center gap-2 bg-white/10 text-gray-200 font-semibold p-3 rounded-md transition-all hover:bg-white/20 active:scale-95 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                      {t('reset')}
                    </button>
                     <label htmlFor="upload-new" className="flex cursor-pointer items-center justify-center gap-2 bg-white/10 text-gray-200 font-semibold p-3 rounded-md transition-all hover:bg-white/20 active:scale-95 text-sm">
                      {t('uploadNew')}
                    </label>
                    <input id="upload-new" type="file" className="hidden" accept="image/*" onChange={(e) => e.target.files && e.target.files.length > 0 && handleImageUpload(e.target.files[0])} />
                    <button onClick={handleDownload} disabled={!currentImage || isLoading} className="flex items-center justify-center gap-2 bg-green-600 text-white font-semibold p-3 rounded-md transition-all hover:bg-green-500 active:scale-95 text-sm disabled:opacity-50 disabled:bg-green-800 disabled:cursor-not-allowed">
                      {t('downloadImage')}
                    </button>
                  </div>
                </div>

                {/* IMAGE DISPLAY */}
                <div className="flex-grow flex items-center justify-center bg-black/20 rounded-lg overflow-hidden border border-gray-700/50 relative">
                  {isLoading && (
                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
                      <Spinner messages={[t('loadingMessage')]} />
                    </div>
                  )}

                  {error && (
                    <div className="absolute inset-0 bg-red-900/50 flex flex-col items-center justify-center text-center p-4 z-20 backdrop-blur-sm">
                        <h3 className="text-xl font-bold text-red-200">{t('errorTitle')}</h3>
                        <p className="text-red-300 my-2">{error}</p>
                        <button onClick={() => setError(null)} className="mt-2 bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded">
                            {t('tryAgain')}
                        </button>
                    </div>
                  )}

                  <div className="relative w-full h-full flex items-center justify-center">
                    {activeTab === 'crop' ? (
                      <ReactCrop
                        crop={crop}
                        onChange={c => setCrop(c)}
                        onComplete={c => setCompletedCrop(c)}
                        aspect={aspect}
                        className="max-w-full max-h-full"
                      >
                        <img ref={imgRef} src={currentImageUrl ?? ''} alt="Current" className="max-w-full max-h-full object-contain" />
                      </ReactCrop>
                    ) : (
                      <img
                        ref={imgRef}
                        src={isComparing ? originalImageUrl ?? '' : currentImageUrl ?? ''}
                        alt={isComparing ? "Original" : "Current"}
                        onClick={handleImageClick}
                        className={`max-w-full max-h-full object-contain ${activeTab === 'retouch' && !isLoading ? 'cursor-crosshair' : ''}`}
                      />
                    )}
                    {displayHotspot && activeTab === 'retouch' && !isLoading && (
                      <div className="absolute pointer-events-none" style={{ left: displayHotspot.x, top: displayHotspot.y, transform: 'translate(-50%, -50%)' }}>
                        <div className="w-8 h-8 rounded-full bg-blue-500/50 border-2 border-white animate-ping"></div>
                        <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white absolute top-0 left-0 flex items-center justify-center">
                          <BullseyeIcon className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* RIGHT PANEL - CONTROLS */}
                <div className="w-full lg:w-1/3 flex flex-col gap-4">
                  {/* TABS */}
                  <div className="grid grid-cols-4 gap-1 bg-gray-900/50 p-1 rounded-lg border border-gray-700">
                    {TABS.map(tab => (
                      <button 
                        key={tab.id}
                        onClick={() => handleTabClick(tab.id)}
                        disabled={isLoading}
                        className={`w-full text-center font-semibold py-2.5 rounded-md transition-all text-sm ${activeTab === tab.id ? 'bg-blue-500 text-white' : 'text-gray-400 hover:bg-white/10'}`}
                      >
                        {t(tab.nameKey)}
                      </button>
                    ))}
                  </div>

                  {/* RETOUCH PANEL */}
                  {activeTab === 'retouch' && (
                    <div className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 flex flex-col gap-4 animate-fade-in backdrop-blur-sm">
                      <p className="text-center text-gray-300 font-medium">
                          {editHotspot ? t('retouchPromptHotspot') : t('retouchPromptClick')}
                      </p>
                      <input
                          type="text"
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          placeholder={editHotspot ? t('retouchInputPlaceholderActive') : t('retouchInputPlaceholderInactive')}
                          className="w-full bg-gray-800 border border-gray-600 text-gray-200 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition disabled:cursor-not-allowed disabled:opacity-60 text-base"
                          disabled={!editHotspot || isLoading}
                      />
                      <button
                          onClick={() => handleGenerate(prompt, currentImage, editHotspot)}
                          className="w-full bg-gradient-to-br from-blue-600 to-blue-500 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner text-base disabled:from-blue-800 disabled:to-blue-700 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
                          disabled={isLoading || !prompt.trim() || !editHotspot}
                      >
                          {t('generate')}
                      </button>
                    </div>
                  )}

                  {activeTab === 'filters' && <FilterPanel onApplyFilter={handleApplyFilter} isLoading={isLoading} />}
                  {activeTab === 'adjust' && <AdjustmentPanel onApplyAdjustment={handleApplyAdjustment} isLoading={isLoading} />}
                  {activeTab === 'crop' && <CropPanel onApplyCrop={handleApplyCrop} onSetAspect={setAspect} isLoading={isLoading} isCropping={!!completedCrop?.width && !!completedCrop?.height} />}
                </div>
              </main>
            )}
          </>
        )}
    </div>
  );
};

export default App;