import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { NilaiService } from './nilai.service.js';
import { HitungDto } from './dto/hitung.dto.js';

@Controller('nilai')
export class NilaiController {
  constructor(private readonly nilaiService: NilaiService) {}

  // SOAL 4 — Penghitung Nilai Rapor
  @Post('hitung')
  hitung(@Body() body: HitungDto) {
    // Validasi nama
    if (
      typeof body.nama !== 'string' ||
      body.nama.trim().length === 0
    ) {
      throw new BadRequestException('nama harus string dan tidak boleh kosong');
    }

    // Validasi tugas
    if (!Array.isArray(body.tugas) || body.tugas.length < 1) {
      throw new BadRequestException('tugas harus array berisi minimal 1 angka');
    }
    for (const [idx, t] of body.tugas.entries()) {
      if (typeof t !== 'number' || t < 0 || t > 100) {
        throw new BadRequestException(
          `tugas[${idx}] harus angka antara 0 sampai 100`,
        );
      }
    }

    // Validasi uts & uas
    if (typeof body.uts !== 'number' || body.uts < 0 || body.uts > 100) {
      throw new BadRequestException('uts harus angka antara 0 sampai 100');
    }
    if (typeof body.uas !== 'number' || body.uas < 0 || body.uas > 100) {
      throw new BadRequestException('uas harus angka antara 0 sampai 100');
    }

    return this.nilaiService.hitung(body);
  }
}
