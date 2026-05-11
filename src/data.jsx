// Mock data
const STUDENTS = [
  {id:1, nama:"Adelia Putri Maharani", nisn:"0078451123", nis:"24001", kelas:"8A", rfid:"A3F2B1C9", hp:"081234567811", status:"hadir", time:"07:08"},
  {id:2, nama:"Bagas Pratama",        nisn:"0078451124", nis:"24002", kelas:"8A", rfid:"B4A1D8E2", hp:"081234567812", status:"terlambat", time:"07:42"},
  {id:3, nama:"Citra Larasati",       nisn:"0078451125", nis:"24003", kelas:"8B", rfid:"C5B3F9A0", hp:"081234567813", status:"hadir", time:"06:55"},
  {id:4, nama:"Dimas Aryasena",       nisn:"0078451126", nis:"24004", kelas:"7A", rfid:"D8C4E2B1", hp:"081234567814", status:"alpha",  time:"—"},
  {id:5, nama:"Erika Salsabila",      nisn:"0078451127", nis:"24005", kelas:"9A", rfid:"E9D5C4A3", hp:"081234567815", status:"hadir", time:"07:12"},
  {id:6, nama:"Fajar Nugraha",        nisn:"0078451128", nis:"24006", kelas:"7B", rfid:"F0E6D5B2", hp:"081234567816", status:"hadir", time:"07:01"},
  {id:7, nama:"Gita Anggraini",       nisn:"0078451129", nis:"24007", kelas:"8A", rfid:"01F7E6C3", hp:"081234567817", status:"terlambat", time:"07:38"},
  {id:8, nama:"Haris Maulana",        nisn:"0078451130", nis:"24008", kelas:"9B", rfid:"12A8F7D4", hp:"081234567818", status:"hadir", time:"07:15"},
  {id:9, nama:"Indira Permatasari",   nisn:"0078451131", nis:"24009", kelas:"7A", rfid:"23B9A8E5", hp:"081234567819", status:"hadir", time:"06:48"},
  {id:10, nama:"Jovan Setiawan",      nisn:"0078451132", nis:"24010", kelas:"8B", rfid:"34CAB9F6", hp:"081234567820", status:"alpha",  time:"—"},
];

const WEEK_CHART = [
  {day:"Sen", hadir:218, terlambat:14, alpha:6},
  {day:"Sel", hadir:222, terlambat:9,  alpha:5},
  {day:"Rab", hadir:215, terlambat:17, alpha:8},
  {day:"Kam", hadir:228, terlambat:6,  alpha:3},
  {day:"Jum", hadir:210, terlambat:12, alpha:12},
  {day:"Sab", hadir:198, terlambat:11, alpha:24},
  {day:"Hari ini", hadir:206, terlambat:12, alpha:18},
];

const SCHEDULE = [
  {hari:"Senin",  on:true, masuk:"07:00", late:"07:30", pulang:"13:30"},
  {hari:"Selasa", on:true, masuk:"07:00", late:"07:30", pulang:"13:30"},
  {hari:"Rabu",   on:true, masuk:"07:00", late:"07:30", pulang:"13:30"},
  {hari:"Kamis",  on:true, masuk:"07:00", late:"07:30", pulang:"13:30"},
  {hari:"Jumat",  on:true, masuk:"07:00", late:"07:30", pulang:"11:00"},
  {hari:"Sabtu",  on:false,masuk:"07:00", late:"07:30", pulang:"12:00"},
];

const DEVICES = [
  {id:"ESP32-001", lokasi:"Pintu Gerbang Utama", online:true,  last:"baru saja",  sinyal:4},
  {id:"ESP32-002", lokasi:"Kelas 7A",           online:true,  last:"2 menit lalu", sinyal:3},
  {id:"ESP32-003", lokasi:"Kelas 8A",           online:true,  last:"1 menit lalu", sinyal:4},
  {id:"ESP32-004", lokasi:"Kelas 9B",           online:false, last:"34 menit lalu", sinyal:0},
];

const DEVICE_LOGS = [
  {nama:"Adelia Putri M.", kelas:"8A", t:"07:08:21"},
  {nama:"Bagas Pratama",   kelas:"8A", t:"07:42:11"},
  {nama:"Gita Anggraini",  kelas:"8A", t:"07:38:02"},
  {nama:"Erika Salsabila", kelas:"9A", t:"07:12:48"},
  {nama:"Haris Maulana",   kelas:"9B", t:"07:15:33"},
];

const KELAS = ["7A","7B","7C","8A","8B","8C","9A","9B","9C"];

// Month-view mock for parent
const MONTH_STATUS = (()=>{
  const arr = [];
  // 30 days, weekdays only
  for(let d=1; d<=30; d++){
    const dow = (d+5) % 7; // arbitrary
    let s = "hadir";
    if(dow===6 || dow===0) s = "libur";
    else if([3,11,19].includes(d)) s = "late";
    else if([7,22].includes(d)) s = "alpha";
    arr.push({d, s});
  }
  return arr;
})();

const PARENT_STUDENT = {
  nama:"Adelia Putri Maharani",
  kelas:"8A",
  nisn:"0078451123",
  tahun:"2025/2026",
  status:"hadir",
  tapMasuk:"07:08",
  tapPulang:"13:32",
};

Object.assign(window, {STUDENTS, WEEK_CHART, SCHEDULE, DEVICES, DEVICE_LOGS, KELAS, MONTH_STATUS, PARENT_STUDENT});
