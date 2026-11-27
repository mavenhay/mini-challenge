import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { NilaiModule } from './nilai/nilai.module.js';
import { KasirModule } from './kasir/kasir.module.js';

@Module({
  imports: [NilaiModule, KasirModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
