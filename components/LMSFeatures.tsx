
import React, { useState, useEffect } from 'react';
import { Card, CardContent, Button, Input, Badge } from './UI';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Trophy, Users, BookOpen, Bell, AlertTriangle, FileDown, CheckCircle, Clock } from 'lucide-react';
import { JurnalEntry, Soal } from '../types';

// ====== JURNAL KEGIATAN GURU ======
export const JurnalKegiatan: React.FC = () => {
  const [jurnal, setJurnal] = useState<JurnalEntry[]>([]);
  const [input, setInput] = useState("");

  const tambahJurnal = () => {
    if (!input.trim()) return;
    setJurnal([{ tanggal: new Date().toLocaleString('id-ID'), catatan: input }, ...jurnal]);
    setInput("");
  };

  return (
    <Card>
      <CardContent className="space-y-4">
        <h3 className="font-bold text-lg flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" /> Jurnal Kegiatan Guru
        </h3>
        <div className="flex gap-2">
          <Input 
            placeholder="Catatan kegiatan hari ini..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
          />
          <Button onClick={tambahJurnal}>Simpan</Button>
        </div>
        <div className="max-h-60 overflow-y-auto space-y-3">
          {jurnal.length === 0 ? (
            <p className="text-slate-400 text-sm text-center py-4 italic">Belum ada catatan.</p>
          ) : (
            jurnal.map((j, i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <p className="text-xs font-semibold text-slate-500 mb-1">{j.tanggal}</p>
                <p className="text-sm text-slate-700">{j.catatan}</p>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// ====== ABSENSI + INTEGRASI WA ======
export const AbsensiSiswa: React.FC = () => {
  const siswa = ["Andi Saputra", "Budi Hermawan", "Siti Aminah", "Dewi Lestari"];
  const [status, setStatus] = useState<Record<string, string>>({});

  const kirimWA = (nama: string) => {
    alert(`Pesan WhatsApp terkirim ke orang tua ${nama}: Putra/Putri Anda hari ini terdeteksi Alfa/Izin.`);
  };

  const updateStatus = (nama: string, st: string) => {
    setStatus(prev => ({ ...prev, [nama]: st }));
  };

  return (
    <Card>
      <CardContent className="space-y-4">
        <h3 className="font-bold text-lg flex items-center gap-2 text-emerald-700">
          <CheckCircle className="w-5 h-5" /> Presensi Harian
        </h3>
        <div className="space-y-3">
          {siswa.map((s, i) => (
            <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 border rounded-lg hover:bg-slate-50 transition-colors gap-2">
              <span className="font-medium text-slate-700">{s}</span>
              <div className="flex flex-wrap gap-2">
                <Button 
                  size="sm" 
                  variant={status[s] === 'Hadir' ? 'primary' : 'outline'} 
                  onClick={() => updateStatus(s, 'Hadir')}
                >Hadir</Button>
                <Button 
                  size="sm" 
                  variant={status[s] === 'Izin' ? 'outline' : 'outline'}
                  className={status[s] === 'Izin' ? 'bg-amber-50 border-amber-300 text-amber-600' : ''}
                  onClick={() => updateStatus(s, 'Izin')}
                >Izin</Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="text-red-500 hover:text-red-700"
                  onClick={() => kirimWA(s)}
                >Kirim WA</Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

// ====== CBT (UJIAN ONLINE ANTI MENCONTEK) ======
export const CBTUjian: React.FC<{ onFinish: (pelanggaran: number) => void }> = ({ onFinish }) => {
  const [soal] = useState<Soal[]>([
    { id: 1, tanya: "Komponen jaringan yang berfungsi menghubungkan beberapa jaringan yang berbeda adalah?", opsi: ["Switch", "Router", "Access Point"], kunci: 1 },
    { id: 2, tanya: "Protocol yang memberikan alamat IP secara otomatis adalah?", opsi: ["DHCP", "DNS", "HTTP"], kunci: 0 },
    { id: 3, tanya: "Perintah CLI untuk mengecek konektivitas adalah?", opsi: ["ls", "ping", "cd"], kunci: 1 },
  ]);

  const [jawaban, setJawaban] = useState<Record<number, number>>({});
  const [waktu, setWaktu] = useState(600);
  const [pelanggaran, setPelanggaran] = useState(0);
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    if (!isStarted) return;
    const timer = setInterval(() => setWaktu((w) => {
      if (w <= 1) {
        clearInterval(timer);
        onFinish(pelanggaran);
        return 0;
      }
      return w - 1;
    }), 1000);
    return () => clearInterval(timer);
  }, [isStarted, pelanggaran, onFinish]);

  useEffect(() => {
    if (!isStarted) return;
    const handleBlur = () => {
      setPelanggaran((p) => {
        const total = p + 1;
        alert(`Peringatan! Terdeteksi berpindah tab. Pelanggaran ke-${total}`);
        if (total >= 3) {
          onFinish(total);
        }
        return total;
      });
    };
    window.addEventListener("blur", handleBlur);
    return () => window.removeEventListener("blur", handleBlur);
  }, [isStarted, onFinish]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!isStarted) {
    return (
      <div className="text-center space-y-4 py-12">
        <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto" />
        <h2 className="text-2xl font-bold">Instruksi Ujian Online</h2>
        <div className="max-w-md mx-auto text-slate-600 text-sm bg-amber-50 p-4 rounded-lg border border-amber-200">
          <ul className="text-left list-disc ml-5 space-y-2">
            <li>Dilarang berpindah tab browser.</li>
            <li>Ujian akan otomatis dikumpulkan jika melakukan 3 pelanggaran.</li>
            <li>Pastikan koneksi internet stabil.</li>
          </ul>
        </div>
        <Button size="lg" onClick={() => setIsStarted(true)}>Mulai Sekarang</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center sticky top-0 bg-slate-50 py-3 z-10 border-b">
        <div className="flex items-center gap-2 font-bold text-lg">
          <Clock className="w-5 h-5 text-indigo-600" /> {formatTime(waktu)}
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={pelanggaran > 0 ? 'error' : 'neutral'}>Pelanggaran: {pelanggaran}/3</Badge>
          <Button variant="danger" size="sm" onClick={() => onFinish(pelanggaran)}>Kumpulkan</Button>
        </div>
      </div>

      {soal.map((s, idx) => (
        <Card key={s.id}>
          <CardContent className="space-y-4">
            <p className="font-semibold text-lg text-slate-800">{idx + 1}. {s.tanya}</p>
            <div className="space-y-2">
              {s.opsi.map((o, i) => (
                <label key={i} className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all hover:bg-slate-50 ${jawaban[s.id] === i ? 'border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500' : 'border-slate-200'}`}>
                  <input
                    type="radio"
                    name={`soal-${s.id}`}
                    className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    onChange={() => setJawaban({ ...jawaban, [s.id]: i })}
                    checked={jawaban[s.id] === i}
                  />
                  <span className="ml-3 text-slate-700 font-medium">{o}</span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
      <div className="pb-10">
        <Button className="w-full py-4 text-lg" onClick={() => onFinish(pelanggaran)}>Selesai & Kumpulkan Ujian</Button>
      </div>
    </div>
  );
};

// ====== REKAP PELANGGARAN ======
export const RekapPelanggaran: React.FC = () => {
  const data = [
    { nama: "Andi", pelanggaran: 3, status: "Auto Submit", tgl: "10/05/2024" },
    { nama: "Budi", pelanggaran: 1, status: "Lulus", tgl: "11/05/2024" },
    { nama: "Caca", pelanggaran: 0, status: "Selesai", tgl: "11/05/2024" }
  ];

  return (
    <Card>
      <CardContent className="space-y-4">
        <h3 className="font-bold text-lg flex items-center gap-2 text-red-700">
          <AlertTriangle className="w-5 h-5" /> Log Pelanggaran Ujian
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold">
              <tr>
                <th className="px-4 py-2">Nama</th>
                <th className="px-4 py-2">Pelanggaran</th>
                <th className="px-4 py-2 text-center">Status</th>
                <th className="px-4 py-2">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.map((d, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium">{d.nama}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full ${d.pelanggaran > 1 ? 'bg-red-100 text-red-700' : 'bg-slate-100'}`}>
                      {d.pelanggaran} x
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={d.status === 'Auto Submit' ? 'error' : 'success'}>{d.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{d.tgl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

// ====== ANALISIS BUTIR SOAL ======
export const AnalisisSoal: React.FC = () => {
  const data = [
    { soal: "No 1", benar: 80, salah: 20 },
    { soal: "No 2", benar: 60, salah: 40 },
    { soal: "No 3", benar: 45, salah: 55 },
    { soal: "No 4", benar: 90, salah: 10 },
  ];

  return (
    <Card>
      <CardContent className="space-y-4">
        <h3 className="font-bold text-lg">Analisis Kualitas Soal</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="soal" axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip cursor={{fill: '#f1f5f9'}} />
              <Bar dataKey="benar" fill="#10b981" radius={[4, 4, 0, 0]} name="Benar (%)" />
              <Bar dataKey="salah" fill="#ef4444" radius={[4, 4, 0, 0]} name="Salah (%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

// ====== EXPORT DATA ======
export const ExportData: React.FC = () => {
  const exportCSV = () => {
    const csv = "Nama,Nilai,Status\nAndi,90,Lulus\nBudi,80,Lulus\nSiti,75,Lulus\nCaca,40,Remidi";
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rekap-nilai-${new Date().toLocaleDateString()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="bg-indigo-600 border-none">
      <CardContent className="flex justify-between items-center text-white">
        <div>
          <h3 className="font-bold text-lg">Download Rekap Nilai</h3>
          <p className="text-indigo-100 text-sm">Unduh hasil belajar dalam format .CSV</p>
        </div>
        <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" onClick={exportCSV}>
          <FileDown className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </CardContent>
    </Card>
  );
};
