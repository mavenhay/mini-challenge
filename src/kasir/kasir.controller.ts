import {
  BadRequestException,
  Body,
  Controller,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { KasirService } from './kasir.service.js';

@Controller('kasir')
export class KasirController {
  constructor(private readonly kasirService: KasirService) {}

  // SOAL 5 — Kasir Toko
  @Post('checkout/:member')
  checkout(
    @Param('member') member: string,
    @Query('metode') metode: string,
    @Body() body: { items: { nama: string; harga: number; qty: number }[] },
  ) {
    const memberValid = ['reguler', 'silver', 'gold'];
    const memberNorm = member?.toLowerCase();
    if (!memberValid.includes(memberNorm)) {
      throw new BadRequestException(
        'member harus reguler, silver, atau gold',
      );
    }

    if (!metode) {
      throw new BadRequestException('Query metode wajib diisi');
    }
    const metodeNorm = metode.toLowerCase();
    if (metodeNorm !== 'tunai' && metodeNorm !== 'qris') {
      throw new BadRequestException('metode harus tunai atau qris');
    }

    const items = body?.items;
    if (!Array.isArray(items) || items.length === 0) {
      throw new BadRequestException('items harus array dan tidak boleh kosong');
    }
    if (items.length > 10) {
      throw new BadRequestException('items maksimal 10 item');
    }

    for (const [idx, item] of items.entries()) {
      const no = idx + 1;
      if (typeof item.nama !== 'string' || item.nama.trim().length === 0) {
        throw new BadRequestException(
          `Item ke-${no}: nama harus string tidak kosong`,
        );
      }
      if (typeof item.harga !== 'number' || item.harga <= 0) {
        throw new BadRequestException(
          `Item ke-${no}: harga harus angka lebih dari 0`,
        );
      }
      if (
        typeof item.qty !== 'number' ||
        !Number.isInteger(item.qty) ||
        item.qty <= 0
      ) {
        throw new BadRequestException(
          `Item ke-${no}: qty harus bilangan bulat lebih dari 0`,
        );
      }
    }

    return this.kasirService.checkout(memberNorm, metodeNorm, items);
  }
}
