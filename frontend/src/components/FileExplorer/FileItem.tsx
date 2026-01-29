import React from 'react';
import { FileItem as FileItemType } from '../../types/filesystem.types';

interface FileItemProps {
  file: FileItemType;
  onNavigate: (path: string) => void;
}

const FileItem: React.FC<FileItemProps> = ({ file, onNavigate }) => {
  const formatSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const handleClick = () => {
    if (file.type === 'directory') {
      onNavigate(file.path);
    }
  };

  return (
    <tr
      className={`file-item ${file.type === 'directory' ? 'directory' : 'file'}`}
      onClick={handleClick}
      style={{ cursor: file.type === 'directory' ? 'pointer' : 'default' }}
    >
      <td className="file-icon">
        {file.type === 'directory' ? '📁' : '📄'}
      </td>
      <td className="file-name">{file.name}</td>
      <td className="file-type">{file.type}</td>
      <td className="file-size">{file.type === 'file' ? formatSize(file.size) : '-'}</td>
      <td className="file-modified">{formatDate(file.modifiedDate)}</td>
    </tr>
  );
};

export default FileItem;
