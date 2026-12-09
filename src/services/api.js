const reviews=[
 [/html|accessible|accessibility/i,'Which choice gives a control a keyboard action and semantic role by default?',['A styled div','A native button','An image'],'A native button supports keyboard activation and exposes its role.'],
 [/css|layout|responsive/i,'How should you check whether a layout is responsive?',['Check one desktop screenshot','Resize across widths and test content overflow','Increase every font size'],'Testing several widths reveals clipping and layout failures.'],
 [/react|component|state|event/i,'Which action schedules a React state update?',['Mutating a local variable','Calling the state setter','Changing a CSS class'],'Calling the state setter schedules a render with the updated state.'],
 [/sql|join|tabular|aggregation/i,'What does an INNER JOIN keep?',['All rows from both tables','Only matching rows from both tables','Only rows with null keys'],'Rows appear when the join condition matches.'],
 [/interview|design|usability|wireframe/i,'What provides direct evidence about a task flow?',['Counting the screens','Observing users attempt the task','Picking a popular colour'],'Observed behaviour reveals where users struggle.'],
 [/python|function|loop|test|exception/i,'Which test is most useful at an input boundary?',['Only the most common input','The limit and values immediately around it','An unrelated example'],'Boundary tests catch off-by-one and validation errors.'],
 [/api|http|json|pagination/i,'Which HTTP status usually signals successful resource creation?',['404','201','503'],'201 Created indicates a new resource was created.']
];
export async function generateTopicQuiz(topic,goal){
 const item=reviews.find(([pattern])=>pattern.test(topic))||reviews.find(([pattern])=>pattern.test(goal));
 const questions=[];
 if(item)questions.push({question:item[1],options:item[2],correctAnswerIndex:1,explanation:item[3]});
 questions.push({question:'How would you demonstrate independent understanding of '+topic+'?',options:['Reproduce a worked example from memory and explain the result','Count the pages read','Copy the solution without checking it'],correctAnswerIndex:0,explanation:'Producing and explaining a result tests recall and application.'},{question:'Your first attempt gives an unexpected result. What should you record?',options:['Only how long you studied','Nothing until it works','The expected result, actual result and one change to test'],correctAnswerIndex:2,explanation:'Comparing expected and actual results makes the next attempt testable.'});
 return questions;
}
export async function generateFlashcards(topic,notes){
 return notes.trim().split(/\n+|(?<=[.!?])\s+/).filter(Boolean).slice(0,12).map((line,i)=>{
  const m=line.match(/^(.{2,70}?)\s*[:=]\s*(.+)$/);
  return m?{front:m[1],back:m[2]}:{front:'Recall note '+(i+1)+' on '+topic,back:line.trim()};
 });
}
