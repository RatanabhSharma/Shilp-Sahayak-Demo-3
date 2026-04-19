import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { UploadIcon, XIcon } from 'lucide-react';
interface FileUploadProps {
  onFileUpload: (file: File) => void;
  onFileRemove: () => void;
  uploadedFile: File | null;
}
const FileUpload: React.FC<FileUploadProps> = ({
  onFileUpload,
  onFileRemove,
  uploadedFile
}) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        onFileUpload(file);
        // Create preview URL
        const reader = new FileReader();
        reader.onload = () => {
          setPreviewUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
    [onFileUpload]
  );
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'application/octet-stream': ['.stl', '.obj']
    },
    maxFiles: 1
  });
  const handleRemove = () => {
    onFileRemove();
    setPreviewUrl(null);
  };
  return (
    <div className="w-full">
      {!uploadedFile ?
      <motion.div
        whileHover={{
          scale: 1.01
        }}
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'}`}
        {...getRootProps()}>
        
          <input {...getInputProps()} />
          <div className="flex flex-col items-center">
            <UploadIcon
            className={`w-10 h-10 mb-3 ${isDragActive ? 'text-blue-500' : 'text-gray-400'}`} />
          
            <p className="text-gray-700 font-medium">
              {isDragActive ?
            'Drop the file here...' :
            'Drag and drop a file here, or click to select'}
            </p>
            <p className="text-gray-500 text-sm mt-1">
              Supports: JPG, PNG, GIF, STL, OBJ
            </p>
          </div>
        </motion.div> :

      <div className="border rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-gray-800">Uploaded File</span>
            <button
            onClick={handleRemove}
            className="text-gray-500 hover:text-red-500">
            
              <XIcon className="w-5 h-5" />
            </button>
          </div>
          {previewUrl && uploadedFile.type.startsWith('image/') ?
        <div className="relative h-48 rounded overflow-hidden">
              <img
            src={previewUrl}
            alt="Preview"
            className="w-full h-full object-contain" />
          
            </div> :

        <div className="bg-gray-100 rounded p-3 flex items-center">
              <div className="bg-blue-100 p-2 rounded-full mr-3">
                <UploadIcon className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {uploadedFile.name}
                </p>
                <p className="text-xs text-gray-500">
                  {(uploadedFile.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
        }
        </div>
      }
    </div>);

};
export default FileUpload;