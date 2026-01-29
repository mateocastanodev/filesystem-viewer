import React, { useState, useEffect } from 'react';
import { filesystemService } from '../../services/filesystem.service';
import { FileItem } from '../../types/filesystem.types';
import Breadcrumb from './Breadcrumb';
import FileList from './FileList';
import './styles.css';

const FileExplorer: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadDirectory = async (path: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await filesystemService.listDirectory(path);
      setFiles(response.items);
      setCurrentPath(response.currentPath);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load directory');
      console.error('Error loading directory:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDirectory('/');
  }, []);

  const handleNavigate = (path: string) => {
    loadDirectory(path);
  };

  return (
    <div className="file-explorer">
      <div className="header">
        <h1>Filesystem Viewer</h1>
        <Breadcrumb currentPath={currentPath} onNavigate={handleNavigate} />
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      )}

      {error && (
        <div className="error">
          <p>Error: {error}</p>
          <button onClick={() => loadDirectory(currentPath)}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <>
          {files.length === 0 ? (
            <div className="empty">
              <p>This directory is empty</p>
            </div>
          ) : (
            <FileList files={files} onNavigate={handleNavigate} />
          )}
        </>
      )}
    </div>
  );
};

export default FileExplorer;
