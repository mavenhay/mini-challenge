import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  // SOAL 1 — Cek Bilangan
  getAngka(a: number) {
    return {
      angka: a,
      jenis: a % 2 === 0 ? 'genap' : 'ganjil',
      kuadrat: a ** 2,
      kelipatanLima: a % 5 === 0,
    };
  }

  // SOAL 2 — Konversi Suhu (pivot melalui Celsius)
  getSuhu(a: number, awal: string, akhir: string) {
    // Step 1: Convert source → Celsius
    let celsius: number;
    if (awal === 'celsius') {
      celsius = a;
    } else if (awal === 'fahrenheit') {
      celsius = (a - 32) * (5 / 9);
    } else {
      // kelvin
      celsius = a - 273.15;
    }

    // Step 2: Convert Celsius → target
    let hasil: number;
    if (akhir === 'celsius') {
      hasil = celsius;
    } else if (akhir === 'fahrenheit') {
      hasil = celsius * (9 / 5) + 32;
    } else {
      // kelvin
      hasil = celsius + 273.15;
    }

    return {
      nilaiAsal: a,
      satuanAsal: awal,
      hasil: Math.round(hasil * 100) / 100,
      satuanHasil: akhir,
    };
  }

  // SOAL 3 — Generator Deret Bilangan
  getDeret(jenis: string, jumlah: number, urutan: string) {
    const data: number[] = [];
    let i = 1;
    while (data.length < jumlah) {
      if (jenis === 'ganjil') {
        data.push(2 * i - 1); // 1, 3, 5, ...
      } else if (jenis === 'genap') {
        data.push(2 * i); // 2, 4, 6, ...
      } else {
        data.push(i * i); // 1, 4, 9, ...
      }
      i++;
    }

    if (urutan === 'desc') {
      data.reverse();
    }

    return {
      jenis,
      jumlah,
      data,
      total: data.reduce((t, n) => t + n, 0),
    };
  }
}
