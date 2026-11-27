import { Injectable } from '@nestjs/common';
import { HitungDto } from './dto/hitung.dto.js';

@Injectable()
export class NilaiService {
  hitung(dto: HitungDto) {
    const rataTugas =
      dto.tugas.reduce((sum, t) => sum + t, 0) / dto.tugas.length;

    const nilaiAkhir =
      Math.round(
        (rataTugas * 0.3 + dto.uts * 0.3 + dto.uas * 0.4) * 100,
      ) / 100;

    let predikat: string;
    if (nilaiAkhir >= 90) predikat = 'A';
    else if (nilaiAkhir >= 80) predikat = 'B';
    else if (nilaiAkhir >= 70) predikat = 'C';
    else predikat = 'D';

    const status = nilaiAkhir >= 75 ? 'Lulus' : 'Remedial';

    return {
      nama: dto.nama.trim(),
      rataTugas: Math.round(rataTugas * 100) / 100,
      nilaiAkhir,
      predikat,
      status,
    };
  }
}
