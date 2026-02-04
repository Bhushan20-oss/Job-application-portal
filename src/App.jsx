import { BrowserRouter,Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './Components/Header/header'
import Home from './Pages/Home/Home';
import JobDetails from './Pages/JobDetails/JobDetails';
import Apply from './Pages/Apply/Apply';
import ApplicationDetails from './Pages/ApplicationDetails.jsx/ApplicationDetails';
import Profile from './Pages/Profile/Profile';
import Applications from './Pages/Applicationlist/Applications'
function App() {


  return (
    <>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/job/:id' element={<JobDetails/>}/>
        <Route path='/apply/:id' element={<Apply/>}/>
        <Route path="/applications" element={<Applications />} />
        <Route path='/applications/:id' element={<ApplicationDetails/>}/>
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>


    </>
  )
}

export default App
