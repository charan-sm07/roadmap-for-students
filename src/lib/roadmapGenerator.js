const tracks = [
  [/react|front.?end|web|full.?stack/i, 'Web development', ['Semantic HTML','Responsive layouts','JavaScript events','Components and state','Fetching JSON','Accessible forms','Integration tests','Performance profiling','Deploy a portfolio app']],
  [/python/i,'Python',['Values and types','Loops and conditions','Functions','File parsing','Exceptions','Automated tests','Generators','Profiling','Package a command-line tool']],
  [/data|analytic|sql/i,'Data analysis',['Tabular data','Summary statistics','Data cleaning','SQL joins','Grouping and aggregation','Chart selection','Sampling bias','Reproducible analysis','Publish a data report']],
  [/design|ux|ui\b/i,'Product design',['User interviews','Task flows','Wireframes','Visual hierarchy','Interactive prototypes','Usability testing','Accessible interfaces','Design systems','Present a case study']],
  [/api|backend/i,'API development',['HTTP requests','JSON payloads','Route design','Input validation','Pagination','Integration tests','Rate limits','API versioning','Publish an API reference']]
];
export function generateRoadmap(goal,skillLevel,timeCommitment,learningStyle){
 const track=tracks.find(([match])=>match.test(goal));
 const titles=track?.[2]||['Key vocabulary','First worked example','Foundational exercises','Compare two approaches','Build a small project','Review and revise','Independent investigation','Evaluate results','Present a final project'].map(t=>t+' · '+goal);
 const first={beginner:0,intermediate:1,advanced:2}[skillLevel]??0;
 return ['Foundations','Guided practice','Independent project'].map((title,i)=>({
  id:'phase-'+(i+1),title,description:['Identify the building blocks and try a first exercise.','Apply the ideas and check your work against a concrete example.','Build something independently and document what you learned.'][i],
  estimatedTime:Math.ceil([12,20,30][i]/Math.max(1,Number(timeCommitment)||1))+' weeks',
  topics:titles.slice(i*3,i*3+3).map((name,j)=>{
   const style=learningStyle==='mixed'?['text','video','projects'][j]:learningStyle;
   const query=encodeURIComponent((track?.[1]||goal)+' '+name+(style==='projects'?' practice exercise':' tutorial'));
   return {name,type:style==='projects'?'Project':style==='video'?'Video':'Reading',source:style==='video'?'YouTube':'Resource search',link:style==='video'?'https://www.youtube.com/results?search_query='+query:'https://www.google.com/search?q='+query}
  })
 })).slice(first);
}
export async function askAiTutor(topic,question){
 if(/quiz|test|review|remember/i.test(question))return 'Recall challenge for '+topic+': close your notes, explain the idea in two sentences, then give a case where it applies. Compare your answer with your resource and correct one detail.';
 if(/example|project|practice|build/i.test(question))return 'Practice '+topic+' with a small worked example. Write down your starting input and expected result, complete the exercise, then change one input and predict the difference. Save both outcomes in your topic notes.';
 return 'For '+topic+', open the linked resource and find its first worked example. Record the definition, trace what happens at each step, and explain the result in your own words. Ask for a practice task or a recall challenge to continue.';
}
