/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useMemo, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { generateImageFromText } from '../services/geminiService';
import Spinner from './Spinner';
import { UploadIcon, PhotoIcon, XCircleIcon } from './icons';

type AspectRatio = '1:1' | '4:3' | '16:9' | '3:4' | '9:16';

const ImageGenerator: React.FC = () => {
    const { t } = useLanguage();
    const [prompt, setPrompt] = useState<string>('');
    const [selectedModelId, setSelectedModelId] = useState<string>('imagen-4.0-generate-001');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
    const [referenceImage, setReferenceImage] = useState<File | null>(null);
    const [referenceImageUrl, setReferenceImageUrl] = useState<string | null>(null);

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
    
    const imageDisplayRef = useRef<HTMLDivElement>(null);

    const models = useMemo(() => [
        { id: 'imagen-4.0-generate-001', name: 'Imagen 4', supportsReference: false, supportsAspectRatio: true, descriptionKey: 'imagen4Description' as const },
        { id: 'gemini-2.5-flash-image-preview', name: 'Gemini Flash', supportsReference: true, supportsAspectRatio: false, descriptionKey: 'geminiFlashDescription' as const },
    ], []);

    const selectedModel = useMemo(() => models.find(m => m.id === selectedModelId)!, [models, selectedModelId]);

    const handleReferenceImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            setReferenceImage(file);
            setReferenceImageUrl(URL.createObjectURL(file));
        }
    };

    const clearReferenceImage = () => {
        setReferenceImage(null);
        if (referenceImageUrl) {
            URL.revokeObjectURL(referenceImageUrl);
            setReferenceImageUrl(null);
        }
    }

    const handleGenerate = async () => {
        if (!prompt.trim() || (selectedModel.supportsReference && !referenceImage)) return;
        setIsLoading(true);
        setError(null);
        setGeneratedImageUrl(null);

        // Scroll to the image display area for better UX
        imageDisplayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });

        try {
            const imageUrl = await generateImageFromText(prompt, selectedModel.id, aspectRatio, referenceImage);
            setGeneratedImageUrl(imageUrl);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError(t('errorGeneratingImage'));
            }
        } finally {
            setIsLoading(false);
        }
    };

    const isGenerateDisabled = isLoading || !prompt.trim() || (selectedModel.supportsReference && !referenceImage);
    
    const loadingMessages = [
        t('loadingMessage1'),
        t('loadingMessage2'),
        t('loadingMessage3'),
        t('loadingMessage4'),
    ];

    return (
        <div className="w-full max-w-4xl mx-auto p-4 md:p-8 flex flex-col lg:flex-row items-start gap-8 animate-fade-in">
            {/* Left Panel - Controls */}
            <div className="w-full lg:w-1/2 flex flex-col gap-5">
                <div className="text-center lg:text-left">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-100">
                        {t('imageGeneratorTitle')}
                    </h2>
                    <p className="mt-2 text-md text-gray-400">
                        {t('imageGeneratorSubtitle')}
                    </p>
                </div>
                
                <div className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 flex flex-col gap-4 backdrop-blur-sm">
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder={t('imageGeneratorPlaceholder')}
                        className="w-full bg-gray-800 border border-gray-600 text-gray-200 rounded-lg p-4 h-36 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-base disabled:opacity-60"
                        disabled={isLoading}
                    />

                    {/* Model Selector */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-400">{t('generationModel')}</label>
                        <div className="grid grid-cols-2 gap-2 bg-gray-900/50 p-1 rounded-lg border border-gray-700">
                            {models.map(model => (
                                <button key={model.id} onClick={() => setSelectedModelId(model.id)} disabled={isLoading}
                                    className={`px-3 py-2 text-sm font-semibold rounded-md transition-all ${selectedModelId === model.id ? 'bg-blue-500 text-white' : 'text-gray-400 hover:bg-white/10'}`}>
                                    {model.name}
                                </button>
                            ))}
                        </div>
                        <p className="text-xs text-gray-500 text-center px-2 h-8 flex items-center justify-center">{t(selectedModel.descriptionKey)}</p>
                    </div>
                    
                    {/* Reference Image Uploader */}
                    <div className={`transition-opacity duration-300 ${!selectedModel.supportsReference ? 'opacity-50' : ''}`}>
                         <label className="text-sm font-medium text-gray-400">{t('uploadReferenceImage')}</label>
                         {referenceImage ? (
                             <div className="mt-2 flex items-center gap-3 bg-gray-900/50 p-2 rounded-lg border border-gray-700">
                                 <img src={referenceImageUrl!} alt="Reference" className="w-12 h-12 rounded-md object-cover" />
                                 <p className="flex-grow text-sm text-gray-300 truncate">{referenceImage.name}</p>
                                 <button onClick={clearReferenceImage} className="text-gray-400 hover:text-white" disabled={isLoading} aria-label={t('clearImage')}>
                                     <XCircleIcon className="w-6 h-6"/>
                                 </button>
                             </div>
                         ) : (
                             <label htmlFor="reference-upload" className={`mt-2 flex flex-col items-center justify-center w-full h-24 border-2 border-gray-600 border-dashed rounded-lg ${selectedModel.supportsReference ? 'cursor-pointer hover:bg-gray-700/50' : 'cursor-not-allowed'} transition`}>
                                 <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                     <PhotoIcon className="w-8 h-8 mb-2 text-gray-500" />
                                     <p className="text-sm text-gray-500">{t('dragAndDrop')}</p>
                                 </div>
                                 <input id="reference-upload" type="file" className="hidden" onChange={handleReferenceImageChange} accept="image/*" disabled={isLoading || !selectedModel.supportsReference}/>
                             </label>
                         )}
                    </div>


                    {/* Aspect Ratio */}
                    <div className={`transition-opacity duration-300 ${!selectedModel.supportsAspectRatio ? 'opacity-50' : ''}`}>
                        <label className="text-sm font-medium text-gray-400">{t('aspectRatioLabel')}</label>
                        <div className="mt-2 grid grid-cols-5 gap-2">
                            {(['1:1', '4:3', '16:9', '3:4', '9:16'] as AspectRatio[]).map(ar => (
                                <button key={ar} onClick={() => setAspectRatio(ar)} disabled={isLoading || !selectedModel.supportsAspectRatio}
                                    className={`py-2 text-sm font-semibold rounded-md transition-colors active:scale-95 disabled:cursor-not-allowed ${aspectRatio === ar ? 'bg-blue-500 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}>
                                    {ar}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerateDisabled}
                        className="w-full mt-2 bg-gradient-to-br from-blue-600 to-blue-500 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner text-base disabled:from-blue-800 disabled:to-blue-700 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
                    >
                        {t('generateImageButton')}
                    </button>
                </div>
            </div>

            {/* Right Panel - Image Display */}
            <div ref={imageDisplayRef} className="w-full lg:w-1/2 flex flex-col items-center gap-4">
                <div className="w-full aspect-square max-w-lg bg-black/20 border border-gray-700/50 rounded-lg flex items-center justify-center overflow-hidden relative">
                    {isLoading && (
                        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
                            <Spinner messages={loadingMessages} />
                        </div>
                    )}
                    {error && (
                        <div className="p-4 text-center text-red-300">
                            <p className="font-semibold text-red-200">{t('errorTitle')}</p>
                            <p className="mt-1">{error}</p>
                        </div>
                    )}
                    {!isLoading && !error && generatedImageUrl && (
                        <img src={generatedImageUrl} alt={prompt} className="w-full h-full object-contain animate-fade-in" />
                    )}
                     {!isLoading && !error && !generatedImageUrl && (
                        <div className="text-gray-500 p-8 text-center">
                           <PhotoIcon className="w-16 h-16 mx-auto text-gray-600"/>
                           <p className="mt-4">Your generated image will appear here.</p>
                        </div>
                    )}
                </div>

                {generatedImageUrl && !isLoading && (
                     <a
                        href={generatedImageUrl}
                        download={`pixshop-generated-${Date.now()}.jpg`}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-bold text-white bg-green-600 rounded-full cursor-pointer hover:bg-green-500 transition-colors animate-fade-in"
                     >
                        <UploadIcon className="w-5 h-5 -scale-y-100" />
                        {t('downloadGeneratedImage')}
                     </a>
                )}
            </div>
        </div>
    );
};

export default ImageGenerator;