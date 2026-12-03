export function registerSW(){if('serviceWorker' in navigator&&import.meta.env.PROD)addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(()=>{})})}
