export interface FileItem {
  name: string;
  path: string;
  type: 'file' | 'directory';
  size: number;
  modifiedDate: string;
  isHidden: boolean;
}

export interface ListDirectoryResponse {
  items: FileItem[];
  currentPath: string;
}
