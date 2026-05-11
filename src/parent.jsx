// Parent portal
const ParentLanding = ({onSubmit}) => {
  const [nisn, setNisn] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [err, setErr] = React.useState("");

  const submit = (e) => {
    e.preventDefault();
    setErr("");
    if(!/^\d{10}$/.test(nisn)){
      setErr("NISN harus terdiri dari 10 digit angka");
      return;
    }
    setLoading(true);
    setTimeout(()=>{
      setLoading(false);
      onSubmit(nisn);
    }, 900);
  };

  return (
    <div className="parent-wrap">
      <form className="parent-card" onSubmit={submit}>
        <div className="school-marks">
          <div className="school-mark govt"><img src="assets/gunungkidul-logo.png" alt="Pemkab Gunungkidul"/></div>
          <div className="school-mark"><img src="assets/smp-logo.png" alt="SMPN 2 Paliyan"/></div>
        </div>
        <h1>Pantau Kehadiran Anak</h1>
        <p className="lead">SMP Negeri 2 Paliyan &middot; Sistem Absensi Digital</p>

        <div className="field" style={{marginBottom:12}}>
          <label>Nomor Induk Siswa Nasional (NISN)</label>
          <input
            className={`input mono ${err?"":""}`}
            style={{
              fontSize:18, letterSpacing:"0.08em", textAlign:"center",
              padding:"14px 12px",
              borderColor: err ? "oklch(0.66 0.14 20)" : undefined
            }}
            inputMode="numeric"
            maxLength={10}
            placeholder="0000000000"
            value={nisn}
            onChange={e=>{setNisn(e.target.value.replace(/\D/g,"")); setErr("");}}
          />
          {err
            ? <div style={{fontSize:12, color:"var(--danger-ink)", fontWeight:600, marginTop:2}}>⚠ {err}</div>
            : <div style={{fontSize:11.5, color:"var(--ink-4)", marginTop:2}}>NISN terdiri dari 10 digit angka</div>}
        </div>

        <button type="submit" className="btn btn-primary" style={{width:"100%", justifyContent:"center", padding:"12px"}} disabled={loading}>
          {loading
            ? <><span className="spinner"/>Mencari data...</>
            : <>Cek Kehadiran <Icon name="arrow-right" size={15}/></>}
        </button>

        <div className="feature-pills">
          <span className="badge primary"><Icon name="calendar" size={12}/>Kehadiran Harian</span>
          <span className="badge primary"><Icon name="chart" size={12}/>Rekap Mingguan</span>
          <span className="badge primary"><Icon name="sparkle" size={12}/>Statistik Bulanan</span>
        </div>

        <div style={{textAlign:"center", marginTop:24, paddingTop:18, borderTop:"1px solid var(--border-2)", fontSize:11.5, color:"var(--ink-4)", lineHeight:1.6}}>
          Jl. Raya Paliyan, Gunungkidul &middot; (0274) 555-0123<br/>
          © 2026 Presensi · Sistem Absensi IoT
        </div>
      </form>

      <style>{`
        .spinner{
          width:14px; height:14px; border-radius:50%;
          border:2px solid rgba(255,255,255,.4);
          border-top-color:white;
          animation: spin .8s linear infinite;
          display:inline-block;
        }
        @keyframes spin{to{transform:rotate(360deg)}}
      `}</style>
    </div>
  );
};

const TodayHero = ({s}) => {
  const cfg = {
    hadir:     {ring:"success", label:"HADIR",       icon:"check"},
    terlambat: {ring:"warning", label:"TERLAMBAT",   icon:"clock"},
    alpha:     {ring:"danger",  label:"TIDAK HADIR", icon:"alert"},
  }[s.status];
  return (
    <div className="status-hero">
      <div className={`ring ${cfg.ring}`}><Icon name={cfg.icon} size={42}/></div>
      <h2 className="status-label" style={{color:`var(--${cfg.ring==="success"?"success":cfg.ring==="warning"?"warning":"danger"})`}}>{cfg.label}</h2>
      <div className="time">Tap masuk pada {s.tapMasuk} WIB</div>
      <div className="tap-rows">
        <div className="tap-row">
          <span>Tap Masuk</span>
          <b className="mono">{s.tapMasuk || "—"}</b>
        </div>
        <div className="tap-row">
          <span>Tap Pulang</span>
          <b className="mono">{s.tapPulang || "Belum tercatat"}</b>
        </div>
      </div>
    </div>
  );
};

const WeekView = () => {
  const today = new Date();
  const days = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
  const data = [
    {s:"hadir", t:"7"},  {s:"hadir", t:"8"},  {s:"late", t:"9"},
    {s:"hadir", t:"10"}, {s:"alpha", t:"11"}, {s:"hadir", t:"12"},
    {s:"hadir", t:"13"},
  ];
  const ico = {hadir:"✓", late:"!", alpha:"✗", libur:"–"};
  const counts = data.reduce((a,d)=>{a[d.s]=(a[d.s]||0)+1; return a;},{});
  return (
    <div>
      <div className="week-row">
        {data.map((d,i)=>(
          <div key={i} className={`week-box ${d.s==="late"?"late":d.s}`}>
            <div className="day">{days[(today.getDay()-6+i+7)%7]}</div>
            <div className="date">{d.t}</div>
            <div className="ico">{ico[d.s]}</div>
          </div>
        ))}
      </div>
      <div style={{display:"flex", justifyContent:"center", gap:14, marginTop:14, fontSize:13, color:"var(--ink-2)"}}>
        <span><b style={{color:"var(--success-ink)"}}>{counts.hadir||0}</b> Hadir</span>
        <span>·</span>
        <span><b style={{color:"var(--warning-ink)"}}>{counts.late||0}</b> Terlambat</span>
        <span>·</span>
        <span><b style={{color:"var(--danger-ink)"}}>{counts.alpha||0}</b> Alpha</span>
      </div>
    </div>
  );
};

const MonthView = () => {
  // generate cells: 30 days, start at offset 3 (so Apr 1 = Wed)
  const offset = 3;
  const cells = [];
  for(let i=0;i<offset;i++) cells.push({empty:true, key:"e"+i});
  MONTH_STATUS.forEach(m => cells.push(m));

  const counts = MONTH_STATUS.reduce((a,d)=>{
    a[d.s]=(a[d.s]||0)+1; return a;
  },{});
  const total = (counts.hadir||0)+(counts.late||0);
  const sek = total + (counts.alpha||0);
  const pct = sek ? Math.round((counts.hadir||0)/sek * 100) : 0;

  return (
    <div>
      <div className="month-head">
        {["M","S","S","R","K","J","S"].map((d,i)=><div key={i}>{d}</div>)}
      </div>
      <div className="month-grid">
        {cells.map((c,i)=>(
          c.empty
            ? <div key={c.key} className="month-cell empty"/>
            : <div key={c.d} className={`month-cell ${c.s} ${c.d===15?"today":""}`}>{c.d}</div>
        ))}
      </div>

      <div style={{
        marginTop:16, padding:14, background:"var(--surface-2)", borderRadius:14,
        display:"grid", gridTemplateColumns:"100px 1fr", gap:14, alignItems:"center"
      }}>
        <div style={{position:"relative", width:84, height:84}}>
          <svg viewBox="0 0 84 84" style={{width:"100%", height:"100%"}}>
            <circle cx="42" cy="42" r="36" fill="none" stroke="var(--border)" strokeWidth="7"/>
            <circle cx="42" cy="42" r="36" fill="none" stroke="var(--success)" strokeWidth="7" strokeLinecap="round"
              strokeDasharray={`${2*Math.PI*36*pct/100} ${2*Math.PI*36}`}
              transform="rotate(-90 42 42)"
              style={{transition:"stroke-dasharray 1s ease"}}/>
          </svg>
          <div style={{position:"absolute", inset:0, display:"grid", placeItems:"center", fontSize:18, fontWeight:800, fontFamily:"JetBrains Mono"}}>{pct}%</div>
        </div>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, fontSize:12.5}}>
          <span><Badge tone="success">Hadir</Badge> <b className="mono">{counts.hadir||0} hari</b></span>
          <span><Badge tone="warning">Terlambat</Badge> <b className="mono">{counts.late||0} hari</b></span>
          <span><Badge tone="danger">Alpha</Badge> <b className="mono">{counts.alpha||0} hari</b></span>
          <span><Badge tone="muted">Libur</Badge> <b className="mono">{counts.libur||0} hari</b></span>
        </div>
      </div>
    </div>
  );
};

const ParentDetail = ({onBack}) => {
  const [tab, setTab] = React.useState("hari");
  const [month, setMonth] = React.useState("April 2026");

  return (
    <div className="parent-wrap" style={{alignItems:"flex-start", padding:"28px 16px"}}>
      <div className="parent-detail">

        <div className="profile">
          <Avatar name={PARENT_STUDENT.nama} size={54}/>
          <div className="profile-info">
            <b>{PARENT_STUDENT.nama}</b>
            <span>Kelas {PARENT_STUDENT.kelas} · NISN <span className="mono">{PARENT_STUDENT.nisn}</span></span>
            <span style={{fontSize:11, color:"var(--ink-4)"}}>Tahun Ajaran {PARENT_STUDENT.tahun}</span>
          </div>
          <Badge tone="success" dot>{PARENT_STUDENT.status==="hadir"?"Hadir":"-"}</Badge>
        </div>

        <div className="tabbar">
          {[
            {k:"hari",   l:"Hari Ini"},
            {k:"minggu", l:"Minggu Ini"},
            {k:"bulan",  l:"Bulan Ini"},
            {k:"pilih",  l:"Pilih Bulan"},
          ].map(t => (
            <button key={t.k} className={tab===t.k?"active":""} onClick={()=>setTab(t.k)}>{t.l}</button>
          ))}
        </div>

        <div style={{animation:"pageIn .35s ease-out both"}} key={tab}>
          {tab==="hari" && <TodayHero s={PARENT_STUDENT}/>}
          {tab==="minggu" && (
            <div className="card card-pad">
              <div style={{fontSize:13.5, fontWeight:700, marginBottom:14}}>7 Hari Terakhir</div>
              <WeekView/>
            </div>
          )}
          {tab==="bulan" && (
            <div className="card card-pad">
              <div style={{fontSize:13.5, fontWeight:700, marginBottom:14}}>April 2026</div>
              <MonthView/>
            </div>
          )}
          {tab==="pilih" && (
            <div className="card card-pad">
              <div style={{display:"flex", gap:10, marginBottom:14}}>
                <select className="select" value={month} onChange={e=>setMonth(e.target.value)} style={{flex:1}}>
                  {["Februari 2026","Maret 2026","April 2026","Mei 2026"].map(m=><option key={m}>{m}</option>)}
                </select>
              </div>
              <MonthView/>
            </div>
          )}
        </div>

        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", padding:"4px 4px"}}>
          <button className="btn btn-ghost" onClick={onBack}>
            <Icon name="arrow-left" size={14}/>Cek NISN Lain
          </button>
          <span style={{fontSize:11.5, color:"var(--ink-4)"}}>Diperbarui {fmtTime(new Date())} WIB</span>
        </div>
      </div>
    </div>
  );
};

const ParentPortal = () => {
  const [view, setView] = React.useState("landing");
  return view==="landing"
    ? <ParentLanding onSubmit={()=>setView("detail")}/>
    : <ParentDetail onBack={()=>setView("landing")}/>;
};

Object.assign(window, {ParentPortal, ParentLanding, ParentDetail});
