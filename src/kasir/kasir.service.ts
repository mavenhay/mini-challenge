import { Injectable } from '@nestjs/common';

@Injectable()
export class KasirService {
  checkout(
    member: string,
    metode: string,
    items: { nama: string; harga: number; qty: number }[],
  ) {
    // Rincian per item
    const rincian = items.map((item) => ({
      nama: item.nama,
      harga: item.harga,
      qty: item.qty,
      subtotal: item.harga * item.qty,
    }));

    const totalItem = rincian.reduce((sum, r) => sum + r.qty, 0);
    const subtotal = rincian.reduce((sum, r) => sum + r.subtotal, 0);

    // Diskon
    const diskonPersen = member === 'gold' ? 0.1 : member === 'silver' ? 0.05 : 0;
    const diskon = Math.round(subtotal * diskonPersen);

    // Biaya admin
    const setelahDiskon = subtotal - diskon;
    const biayaAdmin =
      metode === 'qris' ? Math.round(setelahDiskon * 0.01) : 0;

    const total = setelahDiskon + biayaAdmin;

    return {
      member,
      metode,
      rincian,
      totalItem,
      subtotal,
      diskon,
      biayaAdmin,
      total,
    };
  }
}
