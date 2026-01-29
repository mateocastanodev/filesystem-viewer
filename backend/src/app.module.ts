import { Module } from '@nestjs/common';
import { FilesystemModule } from './filesystem/filesystem.module';

@Module({
  imports: [FilesystemModule],
})
export class AppModule {}
