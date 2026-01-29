import React from 'react';
import { FileItem as FileItemType } from '../../types/filesystem.types';
import FileItem from './FileItem';

interface FileListProps {
  files: FileItemType[];
  onNavigate: (path: string) => void;
}

const FileList: React.FC<FileListProps> = ({ files, onNavigate }) => {
  return (
    <div className="file-list">
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Type</th>
            <th>Size</th>
            <th>Modified</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file) => (
            <FileItem key={file.path} file={file} onNavigate={onNavigate} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FileList;
