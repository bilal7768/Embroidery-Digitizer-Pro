
import React, { useState, useCallback } from 'react';
import { UploadMode } from '../types';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  mode: UploadMode;
}

const getUploadConfig = (mode: UploadMode) => {
    switch(mode) {
        case UploadMode.IMAGE:
            return {
                title: 'Upload Design Image',
                description: 'JPG, PNG, JPEG',
                accept: 'image/jpeg,image/png,image/jpg',
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                )
            };
        case UploadMode.EMBROIDERY_FILE:
            return {
                title: 'Upload Machine File',
                description: 'DST, PES, EXP, JEF, etc.',
                accept: '.dst,.pes,.exp,.jef,.vp3,.xxx',
                 icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                )
            };
        case UploadMode.EMB_FILE:
            return {
                title: 'Upload EMB File',
                description: 'Wilcom EMB format',
                accept: '.emb',
                 icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.789-2.75 9.565M12 11c3.517 0 6.789-1.009 9.565-2.75M12 11v9.565m0-9.565c-3.517 0-6.789 1.009-9.565 2.75m11.16-4.502a9.022 9.022 0 011.08 3.642m-1.08-3.642a9.022 9.022 0 00-1.08-3.642m1.08 3.642L12 11m0 0L10.92 7.358m1.08 3.642a9.023 9.023 0 01-1.08 3.642" />
                    </svg>
                )
            };
    }
};

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, mode }) => {
  const [isDragging, setIsDragging] = useState(false);
  const config = getUploadConfig(mode);

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  }, [onFileUpload]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl">
      <label
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`flex justify-center items-center w-full px-6 py-12 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300 ${isDragging ? 'border-cyan-400 bg-slate-800' : 'border-slate-700 bg-slate-800/50 hover:border-slate-500'}`}
      >
        <div className="text-center">
            {config.icon}
            <h3 className="mt-2 text-xl font-semibold text-slate-200">{config.title}</h3>
            <p className="mt-1 text-sm text-slate-400">Drag & drop or <span className="text-cyan-400 font-medium">click to upload</span></p>
            <p className="mt-1 text-xs text-slate-500">Supported: {config.description}</p>
        </div>
        <input type="file" className="hidden" onChange={handleFileChange} accept={config.accept} />
      </label>
    </div>
  );
};
