export type Device = { id: string; name: string; type: string; location: string; status: 'online' | 'offline'; value: string; unit: string; pin: number; enabled: boolean };
export const demoDevices: Device[] = [
  {id:'ESP-001',name:'Greenhouse sensor',type:'Temperature & humidity',location:'Greenhouse',status:'online',value:'28.4',unit:'°C',pin:4,enabled:true},
  {id:'ESP-002',name:'Irrigation pump',type:'Relay controller',location:'Garden',status:'online',value:'OFF',unit:'',pin:26,enabled:false},
  {id:'ESP-003',name:'Energy monitor',type:'Power meter',location:'Main building',status:'online',value:'1.24',unit:'kW',pin:34,enabled:true},
  {id:'ESP-004',name:'Water tank sensor',type:'Ultrasonic sensor',location:'Roof',status:'online',value:'76',unit:'%',pin:18,enabled:true},
  {id:'ESP-005',name:'Workshop lights',type:'Relay controller',location:'Workshop',status:'offline',value:'—',unit:'',pin:27,enabled:false},
];
export const telemetry = [28,27,29,28,31,33,29,28,30,35,37,34,32,36,38,34,32,34,38,39,36,34,36,38,37,36,38,35,34,37,39,36,35,36,35,34,35,33,34,32,31,33,32,30,31,32,30,29,30];
export function validateDevice(name: string, pin: number) { if (!name.trim() || name.trim().length > 60) return 'Enter a device name between 1 and 60 characters.'; if (!Number.isInteger(pin) || pin < 0 || pin > 39) return 'ESP32 GPIO must be an integer from 0 to 39.'; return null; }
export type CommandInput = { role: 'owner' | 'operator' | 'viewer'; confirmed: boolean; override: boolean; online: boolean; duration: number };
export function validateCommand(c: CommandInput): string | null {
  if (c.role === 'viewer') return 'Viewers cannot issue commands.';
  if (c.override) return 'Manual override is active. Remote commands are locked.';
  if (!c.online) return 'The device is offline.';
  if (!c.confirmed) return 'Explicit confirmation is required.';
  if (!Number.isInteger(c.duration) || c.duration < 1 || c.duration > 30) return 'Duration must be between 1 and 30 seconds.';
  return null;
}
export function commandStatus(ackAt: number | null, issuedAt: number, now: number) {
  if (ackAt !== null && ackAt >= issuedAt && ackAt <= issuedAt + 10000) return 'acknowledged';
  return now >= issuedAt + 10000 ? 'timed_out' : 'pending';
}
export function parseLocalIntent(text: string) {
  const t = text.toLowerCase().trim();
  if (/\b(turn on|start)\b.*\b(pump|irrigation)\b/.test(t)) return { kind:'command' as const, text:'Proposed action: run Irrigation pump for 10 seconds. Review the safety checks and confirm. This is a simulation only.' };
  if (/temperature|humidity|greenhouse/.test(t)) return { kind:'answer' as const, text:'The sample greenhouse temperature is 28.4 °C and humidity is 64%. These are fixed demonstration values, not live readings.' };
  if (/device|status|connected/.test(t)) return { kind:'answer' as const, text:'This workspace has 5 sample devices: 4 marked online and 1 offline in simulation. The MQTT and HTTP adapters are disconnected.' };
  return { kind:'answer' as const, text:'Ollama is disconnected. This local demo recognizes device status, greenhouse temperature, and “turn on the pump”. It is a rule-based assistant, not an AI model.' };
}
export const sections = ['Devices','Dashboards','Automations','Alerts','Reports','Team & access','Integrations','API & firmware','Audit log','Settings'] as const;
export const slug = (s:string) => s.toLowerCase().replaceAll(' & ','-').replaceAll(' ','-');
export const pageMeta = (title:string, description:string) => ({meta:[{title:`${title} · IoTPilot AI`},{name:'description',content:description},{property:'og:title',content:`${title} · IoTPilot AI`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]});