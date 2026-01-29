export class FileItemDto {
  name: string;
  path: string;
  type: 'file' | 'directory';
  size: number;
  modifiedDate: Date;
  isHidden: boolean;
}

export class ListDirectoryResponseDto {
  items: FileItemDto[];
  currentPath: string;
}
