// Each lesson pairs a reference with a deliverable the learner can check.
export const tracks = [
  {
    slug:'web', title:'Frontend development', category:'Engineering', color:'mint', icon:'code',
    blurb:'Build an accessible, responsive site and publish your first portfolio.',
    project:'A responsive portfolio with an accessible contact form', hours:24,
    units:[
      ['Build the page',[
        ['Semantic HTML','Mark up an article with a header, main landmark and labelled navigation.','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content'],
        ['Responsive layouts','Build a card grid that works at 360px and 1200px without sideways scrolling.','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout']]],
      ['Make it interactive',[
        ['JavaScript events','Use a click handler to toggle a navigation panel and update its expanded state.','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events'],
        ['Accessible forms','Label each field and provide a readable error message for an invalid submission.','https://www.w3.org/WAI/tutorials/forms/']]],
      ['Publish your work',[
        ['Keyboard testing','Navigate the whole page using Tab, Enter and Escape. Record and fix one obstacle.','https://www.w3.org/WAI/test-evaluate/easy-checks/'],
        ['Portfolio release','Publish the site and add the live URL and setup instructions to its README.','https://docs.github.com/en/pages']]]
    ]
  },
  {
    slug:'analytics',title:'Data analytics',category:'Data science',color:'peach',icon:'chart',
    blurb:'Turn a messy dataset into a clear answer with SQL, charts and a short report.',
    project:'An evidence-based report using a public dataset',hours:30,
    units:[
      ['Understand the data',[
        ['Choose a question','Write a question with a measurable outcome and identify the columns needed.','https://ourworldindata.org/'],
        ['Clean a table','Check missing values, duplicated rows and inconsistent units. Keep a cleaning log.','https://pandas.pydata.org/docs/getting_started/intro_tutorials/']]],
      ['Analyse patterns',[
        ['SQL aggregation','Group records by category and compare the counts and averages.','https://www.postgresql.org/docs/current/tutorial-agg.html'],
        ['Join two tables','Choose a join key and explain any change in row count after joining.','https://www.postgresql.org/docs/current/tutorial-join.html']]],
      ['Communicate findings',[
        ['Chart selection','Choose a chart that answers your question and label the units and source.','https://www.data-to-viz.com/'],
        ['Write the report','Publish one finding, one limitation and a reproducible analysis notebook.','https://jupyter.org/try']]]
    ]
  },
  {
    slug:'design',title:'Product design',category:'Design',color:'lilac',icon:'design',
    blurb:'Take a user problem from research notes to a tested interface prototype.',
    project:'A tested prototype and a concise design case study',hours:20,
    units:[
      ['Frame the problem',[
        ['User interviews','Draft three open questions and summarise recurring needs from an interview.','https://www.nngroup.com/articles/user-interviews/'],
        ['Task flows','Map the smallest set of steps needed to complete one user goal.','https://www.nngroup.com/articles/task-analysis/']]],
      ['Prototype the solution',[
        ['Wireframes','Sketch two ways to complete the same task. Explain which you will prototype.','https://www.figma.com/resource-library/what-is-wireframing/'],
        ['Interactive prototype','Connect the core screens and include a recovery path for an error.','https://help.figma.com/hc/en-us/categories/360002042553']]],
      ['Test and present',[
        ['Usability testing','Observe someone attempting the task and record where they hesitate.','https://www.nngroup.com/articles/usability-testing-101/'],
        ['Case study','Explain the problem, a design decision, what changed after testing and why.','https://www.nngroup.com/articles/ux-design-portfolios/']]]
    ]
  },
  {
    slug:'python',title:'Python programming',category:'Engineering',color:'sky',icon:'code',
    blurb:'Automate a practical task with functions, files and a tested command-line tool.',
    project:'A command-line report that reads and validates a CSV file',hours:26,
    units:[
      ['Write small programs',[
        ['Control flow','Loop through a list and split the values into two meaningful groups.','https://docs.python.org/3/tutorial/controlflow.html'],
        ['Functions','Extract a repeated calculation into a function. Try it with three inputs.','https://docs.python.org/3/tutorial/controlflow.html#defining-functions']]],
      ['Handle real inputs',[
        ['CSV parsing','Read a CSV with DictReader and summarise one numeric column.','https://docs.python.org/3/library/csv.html'],
        ['Exceptions','Handle a missing file and an invalid value with distinct messages.','https://docs.python.org/3/tutorial/errors.html']]],
      ['Ship a tool',[
        ['Automated tests','Test a valid input, an empty input and an invalid input.','https://docs.python.org/3/library/unittest.html'],
        ['Command-line interface','Accept a file path via argparse and document a working example.','https://docs.python.org/3/library/argparse.html']]]
    ]
  }
];
export const lessonCount=t=>t.units.reduce((sum,[,lessons])=>sum+lessons.length,0);
export function createTrackPlan(track,hours){
  return {goal:track.title,trackSlug:track.slug,skillLevel:'beginner',timeCommitment:hours,learningStyle:'projects',
    phases:track.units.map(([title,lessons],i)=>({id:'unit-'+i,title,description:lessons.map(([name,task])=>name+' — '+task).join(' '),estimatedTime:Math.ceil(track.hours/track.units.length/hours)+' weeks',
      topics:lessons.map(([name,task,link])=>({name,task,link,source:new URL(link).hostname.replace(/^www\./,''),type:'Project',completed:false}))}))};
}
