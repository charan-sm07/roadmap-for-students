import {create} from 'zustand';
import {persist} from 'zustand/middleware';
export function dateKey(date){
  const two=n=>String(n).padStart(2,'0');
  return [date.getFullYear(),two(date.getMonth()+1),two(date.getDate())].join('-');
}
export function weekDays(offset){
  const monday=new Date();monday.setHours(12,0,0,0);
  monday.setDate(monday.getDate()-((monday.getDay()+6)%7)+offset*7);
  return Array.from({length:7},(_,i)=>{const d=new Date(monday);d.setDate(d.getDate()+i);return d});
}
export const useSchedule=create(persist(set=>({
  sessions:[], add:session=>set(s=>({sessions:[...s.sessions,{...session,id:crypto.randomUUID(),done:false}]})),
  update:(id,changes)=>set(s=>({sessions:s.sessions.map(item=>item.id===id?{...item,...changes}:item)})),
  remove:id=>set(s=>({sessions:s.sessions.filter(item=>item.id!==id)}))
}),{name:'pathai-study-calendar-v1'}));
