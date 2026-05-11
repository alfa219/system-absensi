// Shared icons + small components
// All Babel scripts share globals via window assignments at bottom.

const Icon = ({name, size=18, ...props}) => {
  const s = size;
  const stroke = 1.6;
  const common = {width:s, height:s, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:stroke, strokeLinecap:"round", strokeLinejoin:"round", ...props};
  switch(name){
    case "dashboard": return <svg {...common}><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>;
    case "users": return <svg {...common}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3.2-5.2 6-5.2s5.4 1.8 6 5.2"/><circle cx="17" cy="7" r="2.4"/><path d="M21 18c-.4-2.3-1.9-3.7-4-3.9"/></svg>;
    case "clock": return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "chart": return <svg {...common}><path d="M3 21h18"/><path d="M6 17v-5"/><path d="M11 17V8"/><path d="M16 17v-7"/><path d="M21 17V5"/></svg>;
    case "device": return <svg {...common}><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M11 17h2"/><circle cx="12" cy="9" r="2.2"/><path d="M9 6h6"/></svg>;
    case "search": return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case "bell": return <svg {...common}><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>;
    case "refresh": return <svg {...common}><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 4v4h-4"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 20v-4h4"/></svg>;
    case "plus": return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
    case "x": return <svg {...common}><path d="M6 6 18 18M18 6 6 18"/></svg>;
    case "filter": return <svg {...common}><path d="M4 5h16M7 12h10M10 19h4"/></svg>;
    case "download": return <svg {...common}><path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/></svg>;
    case "edit": return <svg {...common}><path d="M4 20h4l10-10-4-4L4 16v4Z"/><path d="m13 6 4 4"/></svg>;
    case "trash": return <svg {...common}><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7v13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7"/></svg>;
    case "camera": return <svg {...common}><path d="M4 7h3l2-2h6l2 2h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.4"/></svg>;
    case "rfid": return <svg {...common}><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10c1.6 0 3 1.4 3 3"/><path d="M7 13c.5 0 1 .5 1 1"/></svg>;
    case "check": return <svg {...common}><path d="m5 13 4 4L19 7"/></svg>;
    case "alert": return <svg {...common}><path d="M12 8v5"/><circle cx="12" cy="16.5" r=".8" fill="currentColor"/><path d="M10.3 3.7 2.6 17a1.9 1.9 0 0 0 1.7 2.8h15.4a1.9 1.9 0 0 0 1.7-2.8L13.7 3.7a1.9 1.9 0 0 0-3.4 0Z"/></svg>;
    case "door": return <svg {...common}><path d="M4 21V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v17"/><path d="M2 21h18"/><circle cx="14" cy="13" r=".9" fill="currentColor"/></svg>;
    case "info": return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".8" fill="currentColor"/></svg>;
    case "arrow-right": return <svg {...common}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>;
    case "arrow-left": return <svg {...common}><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>;
    case "logout": return <svg {...common}><path d="M9 5H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H10"/></svg>;
    case "wifi": return <svg {...common}><path d="M5 12a10 10 0 0 1 14 0"/><path d="M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>;
    case "calendar": return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>;
    case "graduation": return <svg {...common}><path d="M2 9 12 4l10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>;
    case "shield": return <svg {...common}><path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z"/></svg>;
    case "sparkle": return <svg {...common}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8"/></svg>;
    default: return null;
  }
};

const Badge = ({tone="muted", children, dot}) => (
  <span className={`badge ${tone}`}>
    {dot && <span className="dot" />}
    {children}
  </span>
);

const Avatar = ({name, src, size=34}) => {
  const initials = (name||"").split(" ").map(s=>s[0]).slice(0,2).join("").toUpperCase();
  return (
    <div className="avatar" style={{width:size, height:size, fontSize:size*0.36}}>
      {initials}
    </div>
  );
};

const Switch = ({on, onChange}) => (
  <div className={`switch ${on?"on":""}`} onClick={()=>onChange(!on)} role="switch" aria-checked={on}/>
);

// Smooth count-up
const useCountUp = (target, duration=900) => {
  const [val, setVal] = React.useState(0);
  React.useEffect(()=>{
    let raf, start;
    const step = (t)=>{
      if(!start) start = t;
      const p = Math.min(1, (t-start)/duration);
      const eased = 1 - Math.pow(1-p, 3);
      setVal(Math.round(target * eased));
      if(p<1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
};

// Time helper
const fmtTime = (d) => {
  const h = String(d.getHours()).padStart(2,"0");
  const m = String(d.getMinutes()).padStart(2,"0");
  return `${h}:${m}`;
};
const fmtDateID = (d) => {
  const days = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const months = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
};

Object.assign(window, {Icon, Badge, Avatar, Switch, useCountUp, fmtTime, fmtDateID});
