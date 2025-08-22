import React, { useRef } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onFileSelect: (file: FileList | null) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, className = '' }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onFileSelect(event.target.files);
    }
  };

  return (
    <div className={`file-upload ${className}`}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        aria-label="file upload"
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="btn btn-primary"
        aria-label="upload file button"
      >
        Upload File
      </button>
    </div>
  );
};

FileUpload.propTypes = {
  onFileSelect: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;
