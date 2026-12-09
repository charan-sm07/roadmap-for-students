import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import useRoadmapStore from '../store/useRoadmapStore';
export default function LoginSignupPage(){
 const {currentUser,login}=useRoadmapStore();const [name,setName]=useState(currentUser?.name||'');const navigate=useNavigate();
 return <section className="max-w-lg mx-auto px-5 py-16"><h1 className="text-4xl font-bold">Your study profile</h1><p className="my-4">Give this browser workspace a name. Plans, notes and progress are saved on this device. Anyone using this browser profile can open them.</p><form onSubmit={e=>{e.preventDefault();if(name.trim()){login({name:name.trim()});navigate('/dashboard')}}}><label htmlFor="nickname">Display name</label><input id="nickname" autoComplete="nickname" maxLength={50} required value={name} onChange={e=>setName(e.target.value)} className="block border rounded-lg p-3 my-3 w-full text-slate-900"/><button disabled={!name.trim()} className="btn-primary">Open my dashboard</button></form></section>
}
