// Devices page
const SignalBars = ({level}) => (
  <div className="signal-bar">
    {[1,2,3,4].map(i=><i key={i} className={i<=level?"on":""}/>)}
  </div>
);

const DeviceCard = ({d}) => (
  <div className="device-card">
    <div className="head">
      <div className="icon-box"><Icon name="device" size={20}/></div>
      <div className="meta" style={{flex:1}}>
        <b>{d.lokasi}</b>
        <span>{d.id}</span>
      </div>
      {d.online
        ? <span className="device-pill"><span className="live"/>Online</span>
        : <Badge tone="danger" dot>Offline</Badge>}
    </div>

    <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginTop:16}}>
      <div>
        <div style={{fontSize:11, color:"var(--ink-3)", fontWeight:600, marginBottom:4}}>Last Seen</div>
        <div style={{fontSize:13, fontWeight:600}}>{d.last}</div>
      </div>
      <div>
        <div style={{fontSize:11, color:"var(--ink-3)", fontWeight:600, marginBottom:4}}>Sinyal WiFi</div>
        <div style={{display:"flex", alignItems:"center", gap:8}}>
          <SignalBars level={d.sinyal}/>
          <span style={{fontSize:12, color:"var(--ink-2)", fontWeight:600}}>
            {d.sinyal===0 ? "—" : `${d.sinyal*20+12}%`}
          </span>
        </div>
      </div>
    </div>

    {d.online && (
      <div className="log-list">
        <div style={{fontSize:11, color:"var(--ink-3)", fontWeight:600, marginBottom:6}}>AKTIVITAS TERAKHIR</div>
        {DEVICE_LOGS.slice(0,3).map((l,i)=>(
          <div key={i} className="log-item">
            <Avatar name={l.nama} size={22}/>
            <span className="who">{l.nama} <span style={{color:"var(--ink-4)"}}>· {l.kelas}</span></span>
            <span className="when">{l.t}</span>
          </div>
        ))}
      </div>
    )}

    <div style={{display:"flex", gap:8, marginTop:14}}>
      <button className="btn btn-ghost" style={{flex:1}}><Icon name="refresh" size={14}/>Test Ping</button>
      <button className="btn btn-soft" style={{flex:1}} disabled={!d.online}>
        <Icon name="sparkle" size={14}/>Restart
      </button>
    </div>
  </div>
);

const Devices = () => (
  <div className="page-fade">
    <div className="metric-row" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
      <MetricCard tone="success" label="Perangkat Online" value={3} icon="wifi"/>
      <MetricCard tone="danger"  label="Perangkat Offline" value={1} icon="alert"/>
      <MetricCard tone="primary" label="Total Tap Hari Ini" value={218} icon="rfid"/>
    </div>
    <div className="device-grid">
      {DEVICES.map(d => <DeviceCard key={d.id} d={d}/>)}
    </div>
  </div>
);

Object.assign(window, {Devices, DeviceCard});
