// Validation is handled manually in the controller to give clear Indonesian error messages.
// This DTO is a plain type holder.

export class HitungDto {
  nama: string;
  tugas: number[];
  uts: number;
  uas: number;
}