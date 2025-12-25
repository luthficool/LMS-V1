
export type UserRole = 'admin' | 'guru' | 'siswa';

export interface User {
  name: string;
  role: UserRole;
  level?: number;
  xp?: number;
}

export interface CourseStat {
  name: string;
  siswa: number;
}

export interface LeaderboardEntry {
  name: string;
  poin: number;
}

export interface JurnalEntry {
  tanggal: string;
  catatan: string;
}

export interface Soal {
  id: number;
  tanya: string;
  opsi: string[];
  kunci: number;
}
