import { Injectable, BadRequestException, ForbiddenException, NotFoundException, Logger } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';
import { FileItemDto, ListDirectoryResponseDto } from './dto/file-item.dto';

@Injectable()
export class FilesystemService {
  private readonly logger = new Logger(FilesystemService.name);
  private readonly allowedRoot = process.env.FILESYSTEM_ROOT || process.cwd();
  private readonly blockedPaths = process.platform === 'win32' 
    ? ['C:\\Windows', 'C:\\Program Files', 'C:\\Program Files (x86)']
    : ['/etc', '/root', '/sys', '/proc', '/var', '/boot', '/dev'];

  constructor() {
    this.logger.log(`Filesystem root directory: ${this.allowedRoot}`);
    this.logger.log(`Operating system: ${process.platform}`);
    this.logger.log(`Blocked system paths: ${this.blockedPaths.join(', ')}`);
  }

  private normalizePath(inputPath: string): string {
    if (!inputPath || inputPath === '/') {
      return this.allowedRoot;
    }

    const normalized = path.resolve(this.allowedRoot, inputPath);

    // Ensure path is within allowed root
    if (!normalized.startsWith(this.allowedRoot)) {
      throw new ForbiddenException('Access denied: Path outside allowed directory');
    }

    // Check against blocked paths
    for (const blocked of this.blockedPaths) {
      if (normalized.startsWith(blocked)) {
        throw new ForbiddenException('Access denied: Restricted system directory');
      }
    }

    return normalized;
  }

  async listDirectory(requestPath?: string): Promise<ListDirectoryResponseDto> {
    const normalizedPath = this.normalizePath(requestPath || '');

    try {
      const stats = await fs.stat(normalizedPath);

      if (!stats.isDirectory()) {
        throw new BadRequestException('Path is not a directory');
      }

      const entries = await fs.readdir(normalizedPath, { withFileTypes: true });

      const items: FileItemDto[] = await Promise.all(
        entries.map(async (entry) => {
          const fullPath = path.join(normalizedPath, entry.name);
          const stats = await fs.stat(fullPath);

          return {
            name: entry.name,
            path: fullPath.replace(this.allowedRoot, ''),
            type: entry.isDirectory() ? 'directory' : 'file',
            size: stats.size,
            modifiedDate: stats.mtime,
            isHidden: entry.name.startsWith('.')
          };
        })
      );

      // Sort: directories first, then by name
      items.sort((a, b) => {
        if (a.type === b.type) {
          return a.name.localeCompare(b.name);
        }
        return a.type === 'directory' ? -1 : 1;
      });

      return {
        items,
        currentPath: normalizedPath.replace(this.allowedRoot, '') || '/'
      };
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new NotFoundException('Path not found');
      }
      if (error.code === 'EACCES') {
        throw new ForbiddenException('Access denied');
      }
      throw error;
    }
  }

  async getFileInfo(requestPath: string): Promise<FileItemDto> {
    const normalizedPath = this.normalizePath(requestPath);

    try {
      const stats = await fs.stat(normalizedPath);
      const name = path.basename(normalizedPath);

      return {
        name,
        path: normalizedPath.replace(this.allowedRoot, ''),
        type: stats.isDirectory() ? 'directory' : 'file',
        size: stats.size,
        modifiedDate: stats.mtime,
        isHidden: name.startsWith('.')
      };
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new NotFoundException('Path not found');
      }
      if (error.code === 'EACCES') {
        throw new ForbiddenException('Access denied');
      }
      throw error;
    }
  }
}
