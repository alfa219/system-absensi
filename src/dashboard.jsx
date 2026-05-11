// Dashboard page
const StatusBadge = ({s}) => {
  const map = {
    hadir:     {tone:"success", label:"Hadir"},
    terlambat: {tone:"warning", label:"Terlambat"},
    alpha:     {tone:"danger",  label:"Alpha"},
    libur:     {tone:"muted",   label:"Libur"},
  };
  const cfg = map[s] || map.hadir;
  return <Badge tone={cfg.tone} dot>{cfg.label}</Badge>;
};

const MetricCard = ({tone, label, value, delta, icon, sub}) => {
  const animated = useCountUp(value);
  return (
    <div className={`metric ${tone}`}>
      <div className="metric-icon"><Icon name={icon} size={18}/></div>
      <div className="label">{label}</div>
      <div className="value tnum">{animated}</div>
      <div className="foot">
        {delta && <span className={`delta ${delta.dir}`}>{delta.dir==="up"?"↑":"↓"} {delta.val}</span>}
        <span>{sub}</span>
      </div>
    </div>
  );
};

const BarChart = ({data}) => {
  const max = Math.max(...data.map(d=>d.hadir+d.terlambat+d.alpha));
  return (
    <div>
      <div className="bar-chart">
        {data.map((d,i)=>(
          <div className="bar-group" key={i}>
            <div className="bar hadir"    style={{height:`${(d.hadir/max)*100}%`, animationDelay:`${i*60}ms`}} title={`Hadir ${d.hadir}`}/>
            <div className="bar terlambat" style={{height:`${(d.terlambat/max)*100*4}%`, animationDelay:`${i*60+80}ms`, opacity:.95}}/>
            <div className="bar alpha"    style={{height:`${(d.alpha/max)*100*4}%`, animationDelay:`${i*60+160}ms`, opacity:.95}}/>
          </div>
        ))}
      </div>
      <div className="bar-axis">
        {data.map((d,i)=><div key={i}>{d.day}</div>)}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [filterKelas, setFilterKelas] = React.useState("Semua Kelas");
  const [now, setNow] = React.useState(new Date());
  React.useEffect(()=>{
    const t = setInterval(()=>setNow(new Date()), 30_000);
    return ()=>clearInterval(t);
  },[]);
  const list = STUDENTS.filter(s => filterKelas==="Semua Kelas" || s.kelas===filterKelas);

  return (
    <div className="page-fade">
      <div className="metric-row">
        <MetricCard tone="success" label="Hadir Hari Ini" value={206} icon="check" delta={{dir:"up", val:"+12"}} sub="vs kemarin"/>
        <MetricCard tone="warning" label="Terlambat"      value={12}  icon="clock" delta={{dir:"down", val:"-3"}} sub="vs kemarin"/>
        <MetricCard tone="danger"  label="Tidak Hadir"    value={18}  icon="alert" delta={{dir:"down", val:"-5"}} sub="vs kemarin"/>
        <MetricCard tone="primary" label="Total Siswa"    value={236} icon="users" sub="aktif terdaftar"/>
      </div>

      <div className="card">
        <div className="card-head">
          <div>
            <h3>Kehadiran 7 Hari Terakhir</h3>
            <div className="sub">Distribusi status absensi per hari</div>
          </div>
          <div style={{marginLeft:"auto"}} className="legend">
            <span><i style={{background:"var(--success)"}}/>Hadir</span>
            <span><i style={{background:"var(--warning)"}}/>Terlambat</span>
            <span><i style={{background:"var(--danger)"}}/>Alpha</span>
          </div>
        </div>
        <div className="card-pad">
          <BarChart data={WEEK_CHART}/>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <div>
            <h3>Absensi Hari Ini</h3>
            <div className="sub">Diperbarui {fmtTime(now)} WIB · {list.length} entri</div>
          </div>
          <div style={{marginLeft:"auto", display:"flex", gap:8}}>
            <select className="select" style={{width:160}} value={filterKelas} onChange={e=>setFilterKelas(e.target.value)}>
              <option>Semua Kelas</option>
              {KELAS.map(k=><option key={k}>{k}</option>)}
            </select>
            <button className="btn btn-ghost"><Icon name="download" size={15}/>Export</button>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr><th style={{width:36}}>#</th><th>Siswa</th><th>NISN</th><th>Kelas</th><th>Waktu Tap</th><th>Status</th><th style={{width:64}}></th></tr>
            </thead>
            <tbody>
              {list.map((s,i)=>(
                <tr key={s.id}>
                  <td className="row-num tnum">{String(i+1).padStart(2,"0")}</td>
                  <td>
                    <div className="student-cell">
                      <Avatar name={s.nama}/>
                      <div>
                        <b>{s.nama}</b>
                        <div style={{fontSize:11.5, color:"var(--ink-3)"}}>{s.nis}</div>
                      </div>
                    </div>
                  </td>
                  <td className="mono" style={{color:"var(--ink-2)"}}>{s.nisn}</td>
                  <td><Badge tone="primary">{s.kelas}</Badge></td>
                  <td className="mono">{s.time}</td>
                  <td><StatusBadge s={s.status}/></td>
                  <td><button className="icon-btn" style={{width:30,height:30}}><Icon name="arrow-right" size={14}/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, {Dashboard, StatusBadge, MetricCard, BarChart});
