import axios from 'axios';
import { ListDirectoryResponse, FileItem } from '../types/filesystem.types';

const API_BASE_URL = 'http://localhost:3000';

export const filesystemService = {
  async listDirectory(path?: string): Promise<ListDirectoryResponse> {
    const response = await axios.get(`${API_BASE_URL}/api/filesystem/list`, {
      params: { path },
    });
    return response.data;
  },

  async getFileInfo(path: string): Promise<FileItem> {
    const response = await axios.get(`${API_BASE_URL}/api/filesystem/info`, {
      params: { path },
    });
    return response.data;
  },
};
