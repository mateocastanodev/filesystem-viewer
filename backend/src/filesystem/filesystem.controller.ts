import { Controller, Get, Query } from '@nestjs/common';
import { FilesystemService } from './filesystem.service';
import { ListDirectoryDto } from './dto/list-directory.dto';
import { FileItemDto, ListDirectoryResponseDto } from './dto/file-item.dto';

@Controller('api/filesystem')
export class FilesystemController {
  constructor(private readonly filesystemService: FilesystemService) {}

  @Get('list')
  async listDirectory(@Query() query: ListDirectoryDto): Promise<ListDirectoryResponseDto> {
    return this.filesystemService.listDirectory(query.path);
  }

  @Get('info')
  async getFileInfo(@Query('path') path: string): Promise<FileItemDto> {
    return this.filesystemService.getFileInfo(path);
  }
}
