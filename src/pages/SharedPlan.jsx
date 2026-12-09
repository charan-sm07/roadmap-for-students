import {useNavigate,Link,useLocation} from 'react-router-dom';
import useRoadmapStore from '../store/useRoadmapStore';
import {generateRoadmap} from '../lib/roadmapGenerator';
export function sharePlan(plan){
 const {goal,skillLevel,timeCommitment,phases}=plan;
 const content={goal,skillLevel,timeCommitment,phases:phases.map(p=>({id:p.id,title:p.title,description:p.description,estimatedTime:p.estimatedTime,topics:p.topics.map(({name,type,source,link})=>({name,type,source,link}))}))};
 return location.origin+'/shared#'+encodeURIComponent(JSON.stringify(content));
}
function parsePlan(hash){
 if(hash.length>120000)return null;
 try{
  const v=JSON.parse(decodeURIComponent(hash.slice(1)));
  const str=x=>typeof x==='string'&&x.length<=500;
  if(!str(v.goal)||!['beginner','intermediate','advanced'].includes(v.skillLevel)||!Number.isFinite(Number(v.timeCommitment))||!Array.isArray(v.phases)||!v.phases.length||v.phases.length>30)return null;
  const phases=v.phases.map((p,i)=>{
   if(!str(p.title)||!Array.isArray(p.topics)||!p.topics.length||p.topics.length>100)throw Error();
   return {id:'p'+i,title:p.title,description:str(p.description)?p.description:'',estimatedTime:str(p.estimatedTime)?p.estimatedTime:'',topics:p.topics.map(t=>{
    if(!str(t.name))throw Error();
    return {name:t.name,type:str(t.type)?t.type:'Reading',source:str(t.source)?t.source:'Resource',link:typeof t.link==='string'&&/^https:\/\//i.test(t.link)?t.link:undefined};
   })};
  });
  return {goal:v.goal,skillLevel:v.skillLevel,timeCommitment:Number(v.timeCommitment),phases};
 }catch{return null}
}
export default function SharedPlan(){
 const loc=useLocation(),demo=loc.pathname==='/demo';
 const plan=demo?{goal:'Learn React',skillLevel:'beginner',timeCommitment:6,phases:generateRoadmap('Learn React','beginner',6,'mixed')}:parsePlan(loc.hash);
 const save=useRoadmapStore(s=>s.addRoadmap),navigate=useNavigate();
 if(!plan)return <section className="container mx-auto p-10"><h1>That plan link is incomplete.</h1><Link to="/explore">Browse study templates</Link></section>;
 return <section className="max-w-3xl mx-auto p-6 py-12"><p className="text-primary-600 font-bold">{demo?'Student demo':'Shared syllabus'}</p><h1 className="text-4xl font-bold my-3">{plan.goal}</h1><p>{plan.timeCommitment} hours per week · {plan.skillLevel}</p><ol className="my-6 space-y-3">{plan.phases.map(p=><li className="glass-card rounded-xl p-4" key={p.id}><strong>{p.title}</strong><p>{p.topics.map(t=>t.name).join(' · ')}</p></li>)}</ol><button className="btn-primary" onClick={()=>{save(plan);navigate('/roadmap')}}>{demo?'Start demo roadmap':'Save this roadmap'}</button></section>
}
