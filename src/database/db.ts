import type {State} from '../types'
let p:Promise<IDBDatabase>|null=null
const open=()=>p??(p=new Promise<IDBDatabase>((res,rej)=>{const q=indexedDB.open('travelmate',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}))
export async function loadState():Promise<State|undefined>{try{const d=await open();return await new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get('state');q.onsuccess=()=>r(q.result);q.onerror=()=>r(undefined)})}catch{return undefined}}
export async function saveState(s:State){try{const d=await open();d.transaction('kv','readwrite').objectStore('kv').put(s,'state')}catch{}}
