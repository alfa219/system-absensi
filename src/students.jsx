// Students page + Add modal with RFID scanner animation
const RfidScanner = ({onDetected}) => {
  const [code, setCode] = React.useState("");
  React.useEffect(()=>{
    const t = setTimeout(()=>{
      const hex = "F" + Math.floor(Math.random()*0xfffffff).toString(16).toUpperCase().padStart(7,"0");
      setCode(hex);
      onDetected && onDetected(hex);
    }, 2800);
    return ()=>clearTimeout(t);
  },[]);
  return (
    <div className="rfid-scan">
      <div className="rfid-pulse"><Icon name="rfid" size={24}/></div>
      <div style={{flex:1}}>
        <div style={{fontSize:13, fontWeight:700, color:"var(--ink)"}}>
          {code ? "Kartu terdeteksi" : "Menunggu tap kartu..."}
        </div>
        <div style={{fontSize:12, color:"var(--ink-3)", marginTop:2}}>
          {code ? <>UID: <span className="mono" style={{color:"var(--primary-hover)", fontWeight:700}}>{code}</span></> : "Dekatkan kartu ke pembaca RFID di gerbang utama"}
        </div>
      </div>
      {code && <Badge tone="success" dot>Terhubung</Badge>}
    </div>
  );
};

const StudentModal = ({onClose, onSave}) => {
  const [rfid, setRfid] = React.useState("");
  const [scanning, setScanning] = React.useState(true);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>Tambah Data Siswa</h3>
            <p>Lengkapi informasi siswa dan tap kartu RFID untuk pendaftaran</p>
          </div>
          <button className="icon-btn" onClick={onClose}><Icon name="x" size={16}/></button>
        </div>
        <div className="modal-body">
          <div style={{display:"grid", gridTemplateColumns:"140px 1fr", gap:20, marginBottom:18}}>
            <div style={{
              aspectRatio:"1/1", borderRadius:"50%", border:"2px dashed var(--border)",
              display:"grid", placeItems:"center", color:"var(--ink-4)", background:"var(--surface-2)"
            }}>
              <div style={{textAlign:"center"}}>
                <Icon name="camera" size={22}/>
                <div style={{fontSize:11, marginTop:6, fontWeight:600}}>Upload Foto</div>
              </div>
            </div>
            <div style={{display:"grid", gap:12, alignContent:"start"}}>
              <div className="field">
                <label>Nama Lengkap</label>
                <input className="input" placeholder="Mis. Adelia Putri M." defaultValue=""/>
              </div>
              <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:10}}>
                <div className="field"><label>NISN (10 digit)</label><input className="input mono" placeholder="0078451123"/></div>
                <div className="field"><label>NIS Sekolah</label><input className="input mono" placeholder="24001"/></div>
              </div>
              <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:10}}>
                <div className="field">
                  <label>Kelas</label>
                  <select className="select"><option>Pilih kelas...</option>{KELAS.map(k=><option key={k}>{k}</option>)}</select>
                </div>
                <div className="field"><label>No. HP Orang Tua</label><input className="input" placeholder="08123..."/></div>
              </div>
            </div>
          </div>

          <div className="field" style={{marginBottom:12}}>
            <label>Nomor Kartu RFID</label>
            {scanning ? (
              <RfidScanner onDetected={code=>{ setRfid(code); setTimeout(()=>setScanning(false), 700); }}/>
            ) : (
              <div style={{display:"flex", gap:8, alignItems:"center"}}>
                <input className="input mono" value={rfid} onChange={e=>setRfid(e.target.value)} style={{flex:1}}/>
                <button className="btn btn-ghost" onClick={()=>{setScanning(true); setRfid("");}}>
                  <Icon name="refresh" size={14}/>Scan Ulang
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onClose}>Batal</button>
          <button className="btn btn-primary" onClick={onSave}><Icon name="check" size={15}/>Simpan Siswa</button>
        </div>
      </div>
    </div>
  );
};

const Students = () => {
  const [open, setOpen] = React.useState(false);
  const [toast, setToast] = React.useState("");
  const [q, setQ] = React.useState("");
  const [kelas, setKelas] = React.useState("Semua Kelas");

  const list = STUDENTS.filter(s =>
    (kelas==="Semua Kelas" || s.kelas===kelas) &&
    (q==="" || s.nama.toLowerCase().includes(q.toLowerCase()) || s.nisn.includes(q))
  );

  const onSave = () => {
    setOpen(false);
    setToast("Siswa berhasil ditambahkan");
    setTimeout(()=>setToast(""), 2400);
  };

  return (
    <div className="page-fade">
      <div className="filter-bar">
        <div className="search" style={{width:300}}>
          <Icon name="search" size={15}/>
          <input placeholder="Cari nama atau NISN..." value={q} onChange={e=>setQ(e.target.value)}/>
        </div>
        <select className="select" style={{width:160}} value={kelas} onChange={e=>setKelas(e.target.value)}>
          <option>Semua Kelas</option>
          {KELAS.map(k=><option key={k}>{k}</option>)}
        </select>
        <div className="sep"/>
        <span style={{fontSize:12.5, color:"var(--ink-3)"}}>{list.length} siswa</span>
        <div style={{marginLeft:"auto", display:"flex", gap:8}}>
          <button className="btn btn-ghost"><Icon name="download" size={15}/>Import CSV</button>
          <button className="btn btn-primary" onClick={()=>setOpen(true)}>
            <Icon name="plus" size={15}/>Tambah Siswa
          </button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th style={{width:36}}>#</th>
                <th>Siswa</th>
                <th>NISN</th>
                <th>Kelas</th>
                <th>Kartu RFID</th>
                <th>HP Ortu</th>
                <th>Status</th>
                <th style={{width:90}}></th>
              </tr>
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
                        <div style={{fontSize:11.5, color:"var(--ink-3)"}}>NIS {s.nis}</div>
                      </div>
                    </div>
                  </td>
                  <td className="mono">{s.nisn}</td>
                  <td><Badge tone="primary">{s.kelas}</Badge></td>
                  <td className="mono" style={{color:"var(--ink-2)"}}>{s.rfid}</td>
                  <td className="mono" style={{fontSize:12}}>{s.hp}</td>
                  <td><Badge tone="success" dot>Aktif</Badge></td>
                  <td>
                    <div style={{display:"flex", gap:4}}>
                      <button className="icon-btn" style={{width:30,height:30}} title="Edit"><Icon name="edit" size={14}/></button>
                      <button className="icon-btn" style={{width:30,height:30}} title="Hapus"><Icon name="trash" size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {open && <StudentModal onClose={()=>setOpen(false)} onSave={onSave}/>}
      {toast && <div className="toast"><Icon name="check" size={15} style={{color:"var(--success)", marginRight:6, verticalAlign:"-3px"}}/>{toast}</div>}
    </div>
  );
};

Object.assign(window, {Students, RfidScanner});
