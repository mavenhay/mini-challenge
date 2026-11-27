import { BadRequestException, Controller, Get, Param, Query } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // SOAL 1 — Cek Bilangan
  @Get('bilangan/:angka')
  getAngka(@Param('angka') a: string) {
    // Harus bilangan bulat, bukan float, bukan non-numeric
    if (!Number.isInteger(Number(a))) {
      throw new BadRequestException('Angka harus berupa bilangan bulat');
    }
    const an = Number(a);
    if (an < 1 || an > 100) {
      throw new BadRequestException('Angka harus antara 1 sampai 100');
    }
    return this.appService.getAngka(an);
  }

  // SOAL 2 — Konversi Suhu
  @Get('suhu/konversi')
  getSuhu(
    @Query('nilai') nilai: string,
    @Query('dari') dari: string,
    @Query('ke') ke: string,
  ) {
    const satuanValid = ['celsius', 'fahrenheit', 'kelvin'];

    if (nilai === undefined || dari === undefined || ke === undefined) {
      throw new BadRequestException('Query nilai, dari, dan ke wajib diisi');
    }
    const nilaiNum = parseFloat(nilai);
    if (isNaN(nilaiNum)) {
      throw new BadRequestException('nilai harus berupa angka');
    }
    if (!satuanValid.includes(dari)) {
      throw new BadRequestException(
        'dari harus celsius, fahrenheit, atau kelvin',
      );
    }
    if (!satuanValid.includes(ke)) {
      throw new BadRequestException(
        'ke harus celsius, fahrenheit, atau kelvin',
      );
    }
    if (dari === ke) {
      throw new BadRequestException('dari dan ke tidak boleh sama');
    }
    if (dari === 'kelvin' && nilaiNum < 0) {
      throw new BadRequestException(
        'Nilai kelvin tidak boleh kurang dari 0',
      );
    }
    return this.appService.getSuhu(nilaiNum, dari, ke);
  }

  // SOAL 3 — Generator Deret Bilangan
  @Get('deret/:jenis')
  getDeret(
    @Param('jenis') jenis: string,
    @Query('jumlah') jumlah: string,
    @Query('urutan') urutan?: string,
  ) {
    const jenisValid = ['ganjil', 'genap', 'kuadrat'];
    if (!jenisValid.includes(jenis)) {
      throw new BadRequestException(
        'jenis harus ganjil, genap, atau kuadrat',
      );
    }
    if (jumlah === undefined) {
      throw new BadRequestException('Query jumlah wajib diisi');
    }
    if (!Number.isInteger(Number(jumlah))) {
      throw new BadRequestException('jumlah harus bilangan bulat');
    }
    const jum = Number(jumlah);
    if (jum < 1 || jum > 20) {
      throw new BadRequestException('jumlah harus antara 1 sampai 20');
    }
    if (urutan !== undefined && urutan !== 'asc' && urutan !== 'desc') {
      throw new BadRequestException('urutan harus asc atau desc');
    }
    return this.appService.getDeret(jenis, jum, urutan ?? 'asc');
  }
}

