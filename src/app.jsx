// App shell + routing
const NAV = [
  {key:"dashboard", label:"Dashboard",      icon:"dashboard"},
  {key:"students",  label:"Data Siswa",     icon:"users"},
  {key:"schedule",  label:"Konfigurasi Jam",icon:"clock"},
  {key:"reports",   label:"Laporan",        icon:"chart"},
  {key:"devices",   label:"Perangkat",      icon:"device", dot:true},
];

const TITLES = {
  dashboard: ["Dashboard Absensi", "Ringkasan kehadiran hari ini"],
  students:  ["Data Siswa", "Kelola data siswa dan kartu RFID"],
  schedule:  ["Konfigurasi Jam Absensi", "Atur jam masuk, batas terlambat, dan jam pulang per hari"],
  reports:   ["Laporan Kehadiran", "Analisis rekap absensi siswa"],
  devices:   ["Perangkat ESP32", "Status & monitoring pembaca RFID"],
};

const AdminApp = () => {
  const [route, setRoute] = React.useState("dashboard");
  const [now, setNow] = React.useState(new Date());

  React.useEffect(()=>{
    const t = setInterval(()=>setNow(new Date()), 30_000);
    return ()=>clearInterval(t);
  },[]);

  const [title, sub] = TITLES[route];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><img src="assets/smp-logo.png" alt="SMPN 2 Paliyan"/></div>
          <div className="brand-text">
            <b>Presensi</b>
            <span>SMPN 2 Paliyan</span>
          </div>
        </div>

        <div className="nav-section-label">Menu Utama</div>
        {NAV.map(item => (
          <div key={item.key}
               className={`nav-item ${route===item.key?"active":""}`}
               onClick={()=>setRoute(item.key)}>
            <Icon name={item.icon} size={17}/>
            <span>{item.label}</span>
            {item.dot && <span className="badge-dot"/>}
          </div>
        ))}

        <div className="sidebar-footer">
          <div className="user-card">
            <Avatar name="Ratna Sari"/>
            <div className="meta">
              <b>Ratna Sari, S.Pd</b>
              <span>Admin Sekolah</span>
            </div>
            <button className="icon-btn" style={{width:28, height:28}}><Icon name="logout" size={14}/></button>
          </div>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div>
            <div className="crumb">{fmtDateID(now)} · {fmtTime(now)} WIB</div>
            <h1>{title}</h1>
          </div>
          <div className="topbar-spacer"/>
          <div className="topbar-actions">
            <span className="device-pill">
              <span className="live"/>3 dari 4 Perangkat Online
            </span>
            <div className="search">
              <Icon name="search" size={15}/>
              <input placeholder="Cari siswa, NISN, kartu..."/>
            </div>
            <button className="icon-btn" title="Refresh"><Icon name="refresh" size={15}/></button>
            <button className="icon-btn" title="Notifikasi">
              <Icon name="bell" size={15}/>
              <span className="ping"/>
            </button>
          </div>
        </div>

        <div className="content" key={route}>
          {route==="dashboard" && <Dashboard/>}
          {route==="students"  && <Students/>}
          {route==="schedule"  && <Schedule/>}
          {route==="reports"   && <Reports/>}
          {route==="devices"   && <Devices/>}
        </div>
      </main>
    </div>
  );
};

const App = () => {
  const [portal, setPortal] = React.useState("admin"); // admin | parent
  return (
    <>
      {portal==="admin" ? <AdminApp/> : <ParentPortal/>}
      <div className="portal-toggle">
        <button className={portal==="admin"?"active":""} onClick={()=>setPortal("admin")}>
          <Icon name="shield" size={13}/>Portal Guru
        </button>
        <button className={portal==="parent"?"active":""} onClick={()=>setPortal("parent")}>
          <Icon name="users" size={13}/>Portal Ortu
        </button>
      </div>
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
