import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { ResultsPanel } from './components/ResultsPanel';
import { Spinner } from './components/Spinner';
import { digitizeFile } from './services/geminiService';
import { UploadMode, type ProcessingResult } from './types';
import { TabButton } from './components/TabButton';
import { ApiKeyInstructions } from './components/ApiKeyInstructions';

const App: React.FC = () => {
  const [uploadMode, setUploadMode] = useState<UploadMode>(UploadMode.IMAGE);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingResult, setProcessingResult] = useState<ProcessingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isApiConfigured = process.env.API_KEY && process.env.API_KEY !== "";

  const handleFileUpload = useCallback(async (file: File) => {
    setUploadedFile(file);
    setProcessingResult(null);
    setError(null);

    const isImage = file.type.startsWith('image/');
    if(isImage) {
        setPreviewUrl(URL.createObjectURL(file));
    } else {
        setPreviewUrl(null); // No preview for non-image files for now
    }
    
    setIsProcessing(true);

    try {
      const resultText = await digitizeFile(file, uploadMode);
      
      const sections = resultText.split('### Downloadable Files');
      const description = sections[0].trim();
      const filesText = sections[1] || '';

      const primaryRegex = /Primary File: (\w+)/;
      const optionalRegex = /Optional Formats: ([\w, ]+)/;
      
      const primaryMatch = filesText.match(primaryRegex);
      const optionalMatch = filesText.match(optionalRegex);

      const result: ProcessingResult = {
        description: description,
        primaryFormat: primaryMatch ? primaryMatch[1] : 'EMB',
        optionalFormats: optionalMatch ? optionalMatch[1].split(',').map(f => f.trim()) : [],
      };
      
      setProcessingResult(result);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'An error occurred during processing. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  }, [uploadMode]);

  const resetState = () => {
    setUploadedFile(null);
    setPreviewUrl(null);
    setIsProcessing(false);
    setProcessingResult(null);
    setError(null);
  };
  
  const handleModeChange = (mode: UploadMode) => {
    setUploadMode(mode);
    resetState();
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans flex flex-col items-center p-4 md:p-8">
      <Header />
      <main className="w-full max-w-4xl mx-auto flex flex-col items-center">
        {isApiConfigured ? (
          <>
            <div className="bg-slate-800/50 rounded-lg p-2 mb-8 flex items-center gap-2 border border-slate-700">
                <TabButton 
                    label="Image to Embroidery" 
                    isActive={uploadMode === UploadMode.IMAGE} 
                    onClick={() => handleModeChange(UploadMode.IMAGE)} 
                />
                <TabButton 
                    label="Convert to EMB" 
                    isActive={uploadMode === UploadMode.EMBROIDERY_FILE} 
                    onClick={() => handleModeChange(UploadMode.EMBROIDERY_FILE)} 
                />
                <TabButton 
                    label="Export EMB" 
                    isActive={uploadMode === UploadMode.EMB_FILE} 
                    onClick={() => handleModeChange(UploadMode.EMB_FILE)} 
                />
            </div>
            
            {!processingResult && !isProcessing && (
                <FileUpload onFileUpload={handleFileUpload} mode={uploadMode} />
            )}
            
            {isProcessing && <Spinner />}

            {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
            
            {processingResult && uploadedFile && (
              <ResultsPanel
                result={processingResult}
                fileName={uploadedFile.name}
                previewUrl={previewUrl}
                onReset={resetState}
              />
            )}
          </>
        ) : (
          <ApiKeyInstructions />
        )}
      </main>
      <footer className="text-center mt-auto pt-8 text-slate-500 text-sm">
        <p>Powered by Bilal Mughal. All file conversions are simulated for demonstration purposes.</p>
      </footer>
    </div>
  );
};

export default App;