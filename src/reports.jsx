// Reports page
const LineChart = () => {
  const w=600, h=200, p=24;
  const weeks = ["W1","W2","W3","W4","W5","W6","W7","W8"];
  const hadir   = [88, 92, 90, 94, 91, 95, 93, 96];
  const late    = [12, 9, 14, 7, 10, 6, 8, 5];
  const alpha   = [8, 6, 9, 4, 7, 3, 5, 2];
  const all = [...hadir, ...late, ...alpha];
  const max = Math.max(...all) * 1.1;
  const xs = i => p + (i/(weeks.length-1)) * (w - p*2);
  const ys = v => h - p - (v/max) * (h - p*2);
  const path = arr => arr.map((v,i)=>`${i===0?"M":"L"}${xs(i)},${ys(v)}`).join(" ");
  const area = arr => `${path(arr)} L${xs(arr.length-1)},${h-p} L${xs(0)},${h-p} Z`;
  return (
    <div className="line-chart">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="lg-success" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.66 0.11 155)" stopOpacity=".25"/>
            <stop offset="100%" stopColor="oklch(0.66 0.11 155)" stopOpacity="0"/>
          </linearGradient>
        </defs>
        {[0.25,0.5,0.75].map((g,i)=>(
          <line key={i} x1={p} x2={w-p} y1={p+g*(h-p*2)} y2={p+g*(h-p*2)} stroke="var(--border-2)" strokeDasharray="3 4"/>
        ))}
        <path d={area(hadir)} fill="url(#lg-success)"/>
        <path d={path(hadir)} fill="none" stroke="var(--success)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{strokeDasharray:1000, strokeDashoffset:1000, animation:"drawIn 1.2s ease-out forwards"}}/>
        <path d={path(late)}  fill="none" stroke="var(--warning)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{strokeDasharray:1000, strokeDashoffset:1000, animation:"drawIn 1.2s .15s ease-out forwards"}}/>
        <path d={path(alpha)} fill="none" stroke="var(--danger)"  strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{strokeDasharray:1000, strokeDashoffset:1000, animation:"drawIn 1.2s .3s ease-out forwards"}}/>
        {hadir.map((v,i)=>(<circle key={i} cx={xs(i)} cy={ys(v)} r="3" fill="white" stroke="var(--success)" strokeWidth="2"/>))}
        {weeks.map((wk,i)=>(<text key={wk} x={xs(i)} y={h-6} textAnchor="middle" fontSize="10" fill="var(--ink-3)" fontFamily="JetBrains Mono">{wk}</text>))}
      </svg>
      <style>{`@keyframes drawIn{to{stroke-dashoffset:0}}`}</style>
    </div>
  );
};

const PieChart = ({segments}) => {
  const total = segments.reduce((a,s)=>a+s.v, 0);
  let acc = 0;
  const cx=70, cy=70, r=52, sw=18;
  const arcs = segments.map((s,i)=>{
    const startA = (acc/total) * Math.PI*2 - Math.PI/2;
    acc += s.v;
    const endA = (acc/total) * Math.PI*2 - Math.PI/2;
    const large = (endA-startA) > Math.PI ? 1 : 0;
    const sx = cx + r*Math.cos(startA), sy = cy + r*Math.sin(startA);
    const ex = cx + r*Math.cos(endA), ey = cy + r*Math.sin(endA);
    return {d:`M ${sx} ${sy} A ${r} ${r} 0 ${large} 1 ${ex} ${ey}`, color:s.color, key:i};
  });
  return (
    <div className="pie-wrap">
      <svg className="pie-svg" viewBox="0 0 140 140">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border-2)" strokeWidth={sw}/>
        {arcs.map(a=>(
          <path key={a.key} d={a.d} fill="none" stroke={a.color} strokeWidth={sw} strokeLinecap="round"
            style={{transformOrigin:`${cx}px ${cy}px`, animation:`pieIn .8s ${a.key*0.1}s ease-out backwards`}}/>
        ))}
        <text x={cx} y={cy-4} textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--ink)" fontFamily="JetBrains Mono">91%</text>
        <text x={cx} y={cy+14} textAnchor="middle" fontSize="9" fill="var(--ink-3)" fontWeight="600">KEHADIRAN</text>
      </svg>
      <div className="pie-legend">
        {segments.map((s,i)=>(
          <div className="row" key={i}>
            <span className="sw" style={{background:s.color}}/>
            <span>{s.label}</span>
            <b>{s.v}</b>
          </div>
        ))}
      </div>
      <style>{`@keyframes pieIn{from{stroke-dashoffset:300; opacity:0} to{stroke-dashoffset:0; opacity:1}}`}</style>
    </div>
  );
};

const Reports = () => {
  const reportRows = [
    {nama:"Adelia Putri M.",  nisn:"0078451123", kelas:"8A", h:22, t:1, a:1, pct:95.8},
    {nama:"Bagas Pratama",    nisn:"0078451124", kelas:"8A", h:18, t:4, a:2, pct:79.2},
    {nama:"Citra Larasati",   nisn:"0078451125", kelas:"8B", h:24, t:0, a:0, pct:100.0},
    {nama:"Dimas Aryasena",   nisn:"0078451126", kelas:"7A", h:16, t:2, a:6, pct:66.7},
    {nama:"Erika Salsabila",  nisn:"0078451127", kelas:"9A", h:23, t:1, a:0, pct:95.8},
    {nama:"Fajar Nugraha",    nisn:"0078451128", kelas:"7B", h:22, t:2, a:0, pct:91.7},
    {nama:"Gita Anggraini",   nisn:"0078451129", kelas:"8A", h:20, t:3, a:1, pct:83.3},
    {nama:"Haris Maulana",    nisn:"0078451130", kelas:"9B", h:23, t:1, a:0, pct:95.8},
  ];
  const pctColor = p => p>=90 ? "success" : (p>=75 ? "warning" : "danger");

  return (
    <div className="page-fade">
      <div className="filter-bar">
        <div className="field" style={{gap:4}}>
          <input type="date" className="input" defaultValue="2026-04-01" style={{width:160}}/>
        </div>
        <span style={{color:"var(--ink-4)"}}>—</span>
        <div className="field" style={{gap:4}}>
          <input type="date" className="input" defaultValue="2026-04-30" style={{width:160}}/>
        </div>
        <select className="select" style={{width:140}}><option>Semua Kelas</option>{KELAS.map(k=><option key={k}>{k}</option>)}</select>
        <select className="select" style={{width:140}}><option>Semua Status</option><option>Hadir</option><option>Terlambat</option><option>Alpha</option></select>
        <button className="btn btn-soft"><Icon name="filter" size={14}/>Terapkan</button>
        <div style={{marginLeft:"auto", display:"flex", gap:6}}>
          <button className="btn btn-ghost"><Icon name="download" size={14}/>CSV</button>
          <button className="btn btn-ghost"><Icon name="download" size={14}/>PDF</button>
          <button className="btn btn-ghost"><Icon name="download" size={14}/>Excel</button>
        </div>
      </div>

      <div className="metric-row">
        <MetricCard tone="success" label="Total Hadir"      value={4218} icon="check"/>
        <MetricCard tone="warning" label="Total Terlambat"  value={184}  icon="clock"/>
        <MetricCard tone="danger"  label="Total Alpha"      value={92}   icon="alert"/>
        <MetricCard tone="primary" label="% Kehadiran"      value={91}   icon="chart" sub="rata-rata bulan ini"/>
      </div>

      <div className="chart-row">
        <div className="card">
          <div className="card-head">
            <h3>Tren Kehadiran Mingguan</h3>
            <div className="sub">8 minggu terakhir · perbandingan status</div>
          </div>
          <div className="card-pad"><LineChart/></div>
          <div style={{padding:"0 20px 18px"}} className="legend">
            <span><i style={{background:"var(--success)"}}/>Hadir (%)</span>
            <span><i style={{background:"var(--warning)"}}/>Terlambat</span>
            <span><i style={{background:"var(--danger)"}}/>Alpha</span>
          </div>
        </div>
        <div className="card">
          <div className="card-head">
            <h3>Proporsi Status</h3>
            <div className="sub">April 2026</div>
          </div>
          <div className="card-pad">
            <PieChart segments={[
              {label:"Hadir",      v:4218, color:"oklch(0.66 0.11 155)"},
              {label:"Terlambat",  v:184,  color:"oklch(0.75 0.12 65)"},
              {label:"Alpha",      v:92,   color:"oklch(0.66 0.14 20)"},
            ]}/>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h3>Rekap Per Siswa</h3>
          <div className="sub">Rentang 1–30 April 2026 · 24 hari sekolah</div>
        </div>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr><th style={{width:36}}>#</th><th>Siswa</th><th>NISN</th><th>Kelas</th><th>Hadir</th><th>Terlambat</th><th>Alpha</th><th>% Kehadiran</th></tr>
            </thead>
            <tbody>
              {reportRows.map((r,i)=>(
                <tr key={r.nisn}>
                  <td className="row-num tnum">{String(i+1).padStart(2,"0")}</td>
                  <td><div className="student-cell"><Avatar name={r.nama}/><b>{r.nama}</b></div></td>
                  <td className="mono">{r.nisn}</td>
                  <td><Badge tone="primary">{r.kelas}</Badge></td>
                  <td className="mono">{r.h}</td>
                  <td className="mono" style={{color:"var(--warning-ink)"}}>{r.t}</td>
                  <td className="mono" style={{color:"var(--danger-ink)"}}>{r.a}</td>
                  <td><Badge tone={pctColor(r.pct)}>{r.pct.toFixed(1)}%</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, {Reports, LineChart, PieChart});
