// Schedule configuration
const toMin = t => { const [h,m]=t.split(":").map(Number); return h*60+m; };
const dayLabels = ["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];

const DayCard = ({d, onToggle, onChange}) => {
  const total = 24*60;
  const masuk = toMin(d.masuk);
  const late  = toMin(d.late);
  const pulang= toMin(d.pulang);

  const segs = [
    {cls:"hadir", w: (masuk/total)*100},
    {cls:"late",  w: ((late-masuk)/total)*100},
    {cls:"alpha", w: ((pulang-late)/total)*100},
    {cls:"pulang",w: ((total-pulang)/total)*100},
  ];

  return (
    <div className={`day-card ${d.on?"":"off"}`}>
      <div className="head">
        <b>{d.hari}</b>
        {!d.on && <Badge tone="muted">Libur</Badge>}
        <div style={{marginLeft:"auto"}}><Switch on={d.on} onChange={onToggle}/></div>
      </div>

      <div className="time-row">
        <label className="time-pill" title="Jam Masuk">
          <Icon name="clock" size={14}/>
          <input type="time" value={d.masuk} onChange={e=>onChange("masuk", e.target.value)} disabled={!d.on}/>
        </label>
        <label className="time-pill" title="Batas Terlambat">
          <Icon name="alert" size={14}/>
          <input type="time" value={d.late} onChange={e=>onChange("late", e.target.value)} disabled={!d.on}/>
        </label>
        <label className="time-pill" title="Jam Pulang">
          <Icon name="door" size={14}/>
          <input type="time" value={d.pulang} onChange={e=>onChange("pulang", e.target.value)} disabled={!d.on}/>
        </label>
      </div>

      <div style={{marginTop:14}}>
        <div className="timeline">
          {segs.map((s,i)=><div key={i} className={`seg ${s.cls}`} style={{width:`${s.w}%`}}/>)}
        </div>
        <div className="tick-row">
          <span>00:00</span><span>{d.masuk}</span><span>{d.late}</span><span>{d.pulang}</span><span>23:59</span>
        </div>
      </div>
    </div>
  );
};

const Schedule = () => {
  const [days, setDays] = React.useState(SCHEDULE);
  const [preset, setPreset] = React.useState("Reguler");
  const [saved, setSaved] = React.useState(false);

  const setPresetVals = (name) => {
    setPreset(name);
    const presetMap = {
      "Reguler":     {masuk:"07:00", late:"07:30"},
      "Shift Pagi":  {masuk:"06:30", late:"07:00"},
    };
    if(presetMap[name]){
      setDays(days.map(d => ({...d, ...presetMap[name]})));
    }
  };

  const update = (i, key, val) => {
    const next = [...days];
    next[i] = {...next[i], [key]:val};
    setDays(next);
    setPreset("Custom");
  };
  const toggle = (i) => {
    const next=[...days]; next[i]={...next[i], on:!next[i].on}; setDays(next);
  };
  const save = () => { setSaved(true); setTimeout(()=>setSaved(false), 2400); };

  return (
    <div className="page-fade">
      <div className="filter-bar">
        <span style={{fontSize:12.5, color:"var(--ink-3)", fontWeight:600}}>Preset</span>
        <div className="preset-row">
          {[
            {name:"Reguler",    icon:"clock"},
            {name:"Shift Pagi", icon:"sparkle"},
            {name:"Custom",     icon:"edit"},
          ].map(p=>(
            <button key={p.name} className={`preset ${preset===p.name?"active":""}`} onClick={()=>setPresetVals(p.name)}>
              <Icon name={p.icon} size={13} style={{marginRight:6, verticalAlign:"-2px"}}/>
              {p.name}
            </button>
          ))}
        </div>
        <div style={{marginLeft:"auto"}}>
          <button className="btn btn-primary" onClick={save}>
            <Icon name="check" size={15}/>Simpan Konfigurasi
          </button>
        </div>
      </div>

      <div className="day-grid">
        {days.map((d,i)=>(
          <DayCard key={d.hari} d={d} onToggle={()=>toggle(i)} onChange={(k,v)=>update(i,k,v)}/>
        ))}
      </div>

      <div className="card card-pad" style={{display:"flex", gap:14, alignItems:"flex-start"}}>
        <div style={{
          width:36, height:36, borderRadius:10,
          background:"var(--primary-tint)", color:"var(--primary-hover)",
          display:"grid", placeItems:"center", flexShrink:0
        }}><Icon name="info" size={18}/></div>
        <div>
          <b style={{fontSize:13.5}}>Bagaimana sistem menghitung kehadiran?</b>
          <p style={{margin:"4px 0 0", fontSize:12.5, color:"var(--ink-3)", lineHeight:1.6}}>
            Tap sebelum <b>Jam Masuk</b> → dihitung <span style={{color:"var(--success-ink)", fontWeight:600}}>Hadir</span>.
            Antara <b>Jam Masuk</b> dan <b>Batas Terlambat</b> → <span style={{color:"var(--warning-ink)", fontWeight:600}}>Terlambat</span>.
            Setelah batas atau tidak tap → <span style={{color:"var(--danger-ink)", fontWeight:600}}>Alpha</span>.
            Perubahan berlaku mulai hari berikutnya.
          </p>
        </div>
      </div>

      {saved && <div className="toast"><Icon name="check" size={15} style={{color:"var(--success)", marginRight:6, verticalAlign:"-3px"}}/>Konfigurasi tersimpan</div>}
    </div>
  );
};

Object.assign(window, {Schedule});
