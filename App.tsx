
import React, { useState } from 'react';
import { Card, CardContent, Button, Input, Badge } from './components/UI';
// Fixed: Added CheckCircle to imports from lucide-react
import { 
  Trophy, Users, BookOpen, Bell, LogOut, 
  Settings, LayoutDashboard, FileText, ClipboardList, 
  Award, PlayCircle, ShieldCheck, Menu, X, CheckCircle
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell 
} from 'recharts';
import { User, CourseStat, LeaderboardEntry } from './types';
import { 
  JurnalKegiatan, AbsensiSiswa, CBTUjian, 
  RekapPelanggaran, AnalisisSoal, ExportData 
} from './components/LMSFeatures';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isExamMode, setIsExamMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // ===== Dummy Data =====
  const courseStats: CourseStat[] = [
    { name: "SIJA 11", siswa: 32 },
    { name: "SIJA 12", siswa: 28 },
    { name: "PaaS", siswa: 30 },
  ];

  const leaderboard: LeaderboardEntry[] = [
    { name: "Andi Saputra", poin: 980 },
    { name: "Siti Aminah", poin: 920 },
    { name: "Budi Hermawan", poin: 870 },
    { name: "Dewi Lestari", poin: 850 },
  ];

  const login = (role: 'admin' | 'guru' | 'siswa') => {
    setUser({ 
      name: role === 'admin' ? 'Super Admin' : (role === 'guru' ? 'Ibu Guru Ananda' : 'Andi Saputra'),
      role: role,
      level: role === 'siswa' ? 5 : undefined,
      xp: role === 'siswa' ? 850 : undefined
    });
    setActiveTab("dashboard");
  };

  // ===== Login Screen =====
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500 via-transparent to-transparent"></div>
        <Card className="w-full max-w-md relative z-10 border-none shadow-2xl">
          <CardContent className="p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="bg-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 rotate-3 shadow-lg">
                <BookOpen className="text-white w-10 h-10" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">EduSmart LMS</h1>
              <p className="text-slate-500">Silakan login untuk mengakses portal belajar.</p>
            </div>
            
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Username</label>
                <Input placeholder="NISN / NIP" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Password</label>
                <Input type="password" placeholder="••••••••" />
              </div>
              
              <div className="grid grid-cols-1 gap-3 pt-4">
                <Button className="w-full py-3" onClick={() => login('siswa')}>Login sebagai Siswa</Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="w-full" onClick={() => login('guru')}>Login Guru</Button>
                  <Button variant="outline" className="w-full" onClick={() => login('admin')}>Administrator</Button>
                </div>
              </div>
            </div>
            
            <p className="text-center text-xs text-slate-400">Copyright &copy; 2024 EduSmart Pro - LMS for Excellence</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ===== Exam Mode Overlay =====
  if (isExamMode) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8">
        <CBTUjian onFinish={(p) => {
          setIsExamMode(false);
          setActiveTab("dashboard");
          alert(`Ujian selesai! Tercatat ${p} pelanggaran.`);
        }} />
      </div>
    );
  }

  // ===== Sidebar Navigation =====
  const Navigation = () => {
    const menuItems = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'cbt', label: 'Ujian CBT', icon: ShieldCheck, show: user.role === 'siswa' },
      { id: 'absensi', label: 'Absensi', icon: ClipboardList, show: user.role === 'guru' },
      { id: 'jurnal', label: 'Jurnal Guru', icon: FileText, show: user.role === 'guru' },
      { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
      { id: 'management', label: 'Manajemen', icon: Settings, show: user.role === 'admin' },
    ];

    return (
      <nav className="space-y-1">
        {menuItems.filter(m => m.show !== false).map((item) => (
          <button
            key={item.id}
            onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === item.id 
              ? 'bg-indigo-50 text-indigo-700' 
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>
    );
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <BookOpen className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-slate-800">EduSmart</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar (Desktop & Mobile) */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r transform transition-transform duration-200 ease-in-out md:translate-x-0 md:static md:inset-auto
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col p-6">
          <div className="hidden md:flex items-center gap-3 mb-10">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">EduSmart LMS</h2>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            <Navigation />
          </div>

          <div className="pt-6 border-t">
            <div className="bg-slate-50 rounded-xl p-4 mb-4">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">User Aktif</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                  {user.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                </div>
              </div>
            </div>
            <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => setUser(null)}>
              <LogOut className="w-5 h-5 mr-3" /> Keluar
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-6xl mx-auto w-full">
        
        {/* Header Dashboard */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Halo, {user.name}! 👋</h1>
            <p className="text-slate-500">Selamat datang kembali di dashboard pembelajaran Anda.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="p-2 bg-white rounded-full border shadow-sm relative cursor-pointer hover:bg-slate-50">
               <Bell className="w-5 h-5 text-slate-600" />
               <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
             </div>
             {user.role === 'siswa' && (
               <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full font-bold">
                 <Award className="w-5 h-5" />
                 <span>Lvl {user.level} • {user.xp} XP</span>
               </div>
             )}
          </div>
        </div>

        {/* Dynamic Page Rendering */}
        <div className="space-y-6">
          
          {activeTab === 'dashboard' && (
            <>
              {/* Role-Specific Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {user.role === 'siswa' && (
                   <>
                    <Card className="bg-white border-l-4 border-l-emerald-500">
                      <CardContent className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-50 rounded-xl"><ClipboardList className="text-emerald-600" /></div>
                        <div>
                          <p className="text-slate-500 text-sm font-medium">Kehadiran</p>
                          <h4 className="text-2xl font-bold text-slate-900">95%</h4>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-l-4 border-l-amber-500">
                      <CardContent className="flex items-center gap-4">
                        <div className="p-3 bg-amber-50 rounded-xl"><Bell className="text-amber-600" /></div>
                        <div>
                          <p className="text-slate-500 text-sm font-medium">Tugas Tertunda</p>
                          <h4 className="text-2xl font-bold text-slate-900">2</h4>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-l-4 border-l-indigo-500">
                      <CardContent className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-50 rounded-xl"><Trophy className="text-indigo-600" /></div>
                        <div>
                          <p className="text-slate-500 text-sm font-medium">Peringkat Kelas</p>
                          <h4 className="text-2xl font-bold text-slate-900">#1</h4>
                        </div>
                      </CardContent>
                    </Card>
                   </>
                )}
                
                {user.role === 'guru' && (
                  <>
                    <Card className="bg-indigo-600 text-white border-none">
                      <CardContent className="flex items-center gap-4">
                        <div className="p-3 bg-white/20 rounded-xl"><BookOpen className="text-white" /></div>
                        <div>
                          <p className="text-indigo-100 text-sm font-medium">Kelas Aktif</p>
                          <h4 className="text-2xl font-bold">3 Kelas</h4>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-l-4 border-l-indigo-500">
                      <CardContent className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-50 rounded-xl"><Bell className="text-indigo-600" /></div>
                        <div>
                          <p className="text-slate-500 text-sm font-medium">Tugas Menunggu</p>
                          <h4 className="text-2xl font-bold text-slate-900">12</h4>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-l-4 border-l-emerald-500">
                      <CardContent className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-50 rounded-xl"><CheckCircle className="text-emerald-600" /></div>
                        <div>
                          <p className="text-slate-500 text-sm font-medium">Absensi Hari Ini</p>
                          <h4 className="text-2xl font-bold text-slate-900">98%</h4>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}

                {user.role === 'admin' && (
                  <>
                    <Card><CardContent className="flex items-center gap-4"><Users className="text-indigo-600" /> <div><p className="text-sm font-medium text-slate-500">Siswa</p><h4 className="text-xl font-bold">420</h4></div></CardContent></Card>
                    <Card><CardContent className="flex items-center gap-4"><BookOpen className="text-indigo-600" /> <div><p className="text-sm font-medium text-slate-500">Mata Pelajaran</p><h4 className="text-xl font-bold">18</h4></div></CardContent></Card>
                    <Card><CardContent className="flex items-center gap-4"><Settings className="text-indigo-600" /> <div><p className="text-sm font-medium text-slate-500">Status Server</p><h4 className="text-xl font-bold text-emerald-600">Optimal</h4></div></CardContent></Card>
                  </>
                )}
              </div>

              {/* Main Visual Data Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="space-y-4">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <LayoutDashboard className="w-5 h-5 text-indigo-600" /> {user.role === 'siswa' ? 'Statistik Nilai Saya' : 'Statistik Keaktifan Kelas'}
                    </h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={courseStats}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                          <Bar dataKey="siswa" radius={[6, 6, 0, 0]} barSize={40}>
                            {courseStats.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#4f46e5' : '#818cf8'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {user.role === 'siswa' ? (
                  <Card>
                    <CardContent className="space-y-4">
                      <h3 className="font-bold text-lg">Mulai Pembelajaran</h3>
                      <div className="space-y-4">
                        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-indigo-600 rounded-lg text-white"><PlayCircle /></div>
                            <div>
                              <h4 className="font-bold text-slate-900">Ujian CBT Tengah Semester</h4>
                              <p className="text-xs text-slate-500">30 Menit • 20 Soal • Komputer Dasar</p>
                            </div>
                          </div>
                          <Button size="sm" onClick={() => setIsExamMode(true)}>Mulai</Button>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-emerald-600 rounded-lg text-white"><FileText /></div>
                            <div>
                              <h4 className="font-bold text-slate-900">Materi SIJA: Cloud Computing</h4>
                              <p className="text-xs text-slate-500">PDF • 12 Halaman</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">Baca</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <AnalisisSoal />
                )}
              </div>
              
              {user.role === 'guru' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <RekapPelanggaran />
                  <ExportData />
                </div>
              )}
            </>
          )}

          {activeTab === 'cbt' && user.role === 'siswa' && (
            <div className="max-w-2xl mx-auto text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-200">
               <ShieldCheck className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
               <h2 className="text-2xl font-bold">Portal Ujian Aman</h2>
               <p className="text-slate-500 mt-2 mb-8">Ujian akan memasuki mode fullscreen and anti mencontek.</p>
               <Button size="lg" onClick={() => setIsExamMode(true)}>Masuk Ruang Ujian</Button>
            </div>
          )}

          {activeTab === 'absensi' && user.role === 'guru' && <AbsensiSiswa />}
          {activeTab === 'jurnal' && user.role === 'guru' && <JurnalKegiatan />}
          
          {activeTab === 'leaderboard' && (
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-6">
                   <h2 className="text-xl font-bold flex items-center gap-2"><Trophy className="text-amber-500" /> Leaderboard Sekolah</h2>
                   <Badge variant="success">Musim Panas 2024</Badge>
                </div>
                <div className="space-y-4">
                  {leaderboard.map((s, i) => (
                    <div key={i} className={`flex items-center justify-between p-4 rounded-xl border ${i === 0 ? 'bg-amber-50 border-amber-200 shadow-sm' : 'bg-white'}`}>
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          i === 0 ? 'bg-amber-400 text-white' : (i === 1 ? 'bg-slate-300 text-slate-600' : 'bg-slate-100 text-slate-500')
                        }`}>
                          {i + 1}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{s.name}</p>
                          <p className="text-xs text-slate-500">SIJA 11 - Siswa Berprestasi</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-indigo-700">{s.poin} XP</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Points Earned</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'management' && user.role === 'admin' && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card><CardContent><h4 className="font-bold mb-4">Manajemen Siswa</h4><div className="flex gap-2"><Input placeholder="Cari NISN..." /><Button>Cari</Button></div></CardContent></Card>
                <Card><CardContent><h4 className="font-bold mb-4">Pengaturan Sistem</h4><div className="space-y-2"><Button variant="outline" className="w-full">Backup Database</Button><Button variant="outline" className="w-full">Pengaturan Ujian Global</Button></div></CardContent></Card>
                <div className="md:col-span-2">
                  <ExportData />
                </div>
             </div>
          )}

        </div>
      </main>
    </div>
  );
}
