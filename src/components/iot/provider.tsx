import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { demoDevices, type Device } from '@/lib/iot';
type State = { lang:string; setLang:(l:string)=>void; devices:Device[]; setDevices:React.Dispatch<React.SetStateAction<Device[]>>; log:string[]; record:(s:string)=>void; override:boolean; setOverride:(s:boolean)=>void };
const Context = createContext<State | null>(null);
export function IoTProvider({children}:{children:ReactNode}) {
 const [lang,setLang]=useState('en'); const [devices,setDevices]=useState(demoDevices); const [log,setLog]=useState(['Simulation workspace opened. No real connections or credentials.']); const [override,setOverride]=useState(false);
 useEffect(()=>{ document.documentElement.lang=lang; },[lang]);
 return <Context.Provider value={{lang,setLang,devices,setDevices,log,record:(s)=>setLog(p=>[s,...p]),override,setOverride}}>{children}</Context.Provider>;
}
export function useIoT(){ const c=useContext(Context); if(!c) throw new Error('IoTProvider missing'); return c; }
export function useText(){const {lang}=useIoT(); return (en:string,te:string)=>lang==='te'?te:en;}