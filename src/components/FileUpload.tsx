import React, { useState } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  };

  return (
    <div className="file-upload">
      <input
        type="file"
        onChange={handleFileInput}
        aria-label="file upload"
        className="border rounded p-2"
      />
      {selectedFile && <p className="mt-2">Selected file: {selectedFile.name}</p>}
    </div>
  );
};

export default FileUpload;
