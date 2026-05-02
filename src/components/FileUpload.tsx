import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface FileUploadProps {
  onUpload: (file: File) => void;
  isLoading: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onUpload, isLoading }) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onUpload(acceptedFiles[0]);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    disabled: isLoading,
  } as any);

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative group cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed p-12 transition-all duration-300",
        isDragActive ? "border-accent bg-accent/5" : "border-gray-300 hover:border-accent/50 hover:bg-white",
        isLoading && "pointer-events-none opacity-50"
      )}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <div className={cn(
          "rounded-full p-4 transition-transform duration-300 group-hover:scale-110",
          isDragActive ? "bg-accent text-white" : "bg-gray-100 text-gray-400 group-hover:bg-accent/10 group-hover:text-accent"
        )}>
          {isLoading ? (
            <Loader2 className="h-8 w-8 animate-spin" />
          ) : (
            <Upload className="h-8 w-8" />
          )}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900 leading-tight">
            {isLoading ? "Analyzing your career..." : "Upload your resume"}
          </h3>
          <p className="mt-1 text-sm text-gray-500 max-w-xs mx-auto">
            {isLoading ? "This usually takes about 10-15 seconds" : "Drag and drop your PDF here, or click to browse files"}
          </p>
        </div>
        {!isLoading && (
          <div className="flex items-center space-x-2 text-xs font-medium text-gray-400">
            <FileText className="h-3 w-3" />
            <span>PDF files only (Max 5MB)</span>
          </div>
        )}
      </div>
      
      {/* Decorative backdrop */}
      <div className="absolute inset-0 -z-10 bg-radial-[at_50%_120%] from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
};
