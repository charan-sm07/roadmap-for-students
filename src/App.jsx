import {Routes,Route,Link} from 'react-router-dom';
import InputPage from './pages/InputPage';
import OutputPage from './pages/OutputPage';
import Dashboard from './pages/Dashboard';
import LoginSignupPage from './pages/LoginSignupPage';
import PomodoroTimer from './components/PomodoroTimer';
import ExplorePage from './pages/ExplorePage';
import SharedPlan from './pages/SharedPlan';
import {StudioHeader,StudioFooter,Overview,MyWorkspace,Planner,Notebook,Library,TrackPage} from './StudyStudio';

export default function App(){
  return <div className="studio-shell"><a className="studio-skip" href="#content">Skip to content</a><StudioHeader/><main id="content"><Routes>
   <Route path="/" element={<Overview/>}/><Route path="/explore" element={<Library/>}/><Route path="/paths/:slug" element={<TrackPage/>}/>
   <Route path="/planner" element={<Planner/>}/><Route path="/notebook" element={<Notebook/>}/><Route path="/dashboard" element={<MyWorkspace/>}/>
   <Route path="/templates" element={<ExplorePage/>}/><Route path="/insights" element={<Dashboard/>}/><Route path="/auth" element={<LoginSignupPage/>}/>
   <Route path="/demo" element={<TrackPage demo/>}/><Route path="/shared" element={<SharedPlan/>}/><Route path="/generate" element={<InputPage/>}/><Route path="/roadmap" element={<OutputPage/>}/>
   <Route path="*" element={<div className="studio-page"><h1 className="s-title">Page not found</h1><Link to="/">Return to overview</Link></div>}/>
  </Routes></main><PomodoroTimer/><StudioFooter/></div>
}
