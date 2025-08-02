import React, { Children, useState } from 'react'





import { BrowserRouter as Router,Routes, Route } from 'react-router-dom'
import Home from './Components/Home'
import Contact from './Components/Contact'
import About from './Components/About'
import Projects from './Components/Projects'
import Skills from './Components/Skills'
import BasicExample from './Components/Navbar'
import UserProfile from './Components/UserProfile'
import Dashboard from './Components/Dashboard'
import Profile from './Components/Profile'
import Settings from './Components/Settings'
import ProtectedRoute from './Components/ProtectedRoute'
import Login from './Components/Login'
import NotFound from './Components/NotFound'
import Consumer from './Components/Consumer'
import ThemeProvider  from './Components/ThemeProvider'
// import ControlledForm from './Components/ControlledForm'
// import UncontrolledForm from './Components/Uncontrolled'
import FormValidation from './Components/FormValidation'


 const App = () => {
//   const [state,dispatch]=useReducer(reducer,{count:0});
    
return (
    <>
   {/* <Consumer/> */}
    {/* <ControlledForm/> */}
    {/* <UncontrolledForm/> */}
    <FormValidation/>
    {/* <h1>{state.count}</h1>
    <button onClick={()=>dispatch({type:'increment'})}>+</button>
    <button onClick={()=>dispatch({type:'decrement'})}>-</button> 
    <UserContext.Provider value={{name:"John",age:"18",address:"nrt"}}>
    
      <Context/> 
    </UserContext.Provider>
  <UseMemo/>
  <Three/>
<PasswordToggle/>
<TodoList/>
<Customhooks/>
  */}

{/* <Router>
  <BasicExample/>

  
  <Routes>
    <Route path="*" element={<NotFound/>}/>

    <Route path="/dashboard" element ={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
    <Route path='/Login' element={<Login/>}/>
    
   <Route path='/Home' element={<Home/>}/>
   <Route path='/Contact' element={<Contact/>}/>
    <Route path='/About' element={<About/>}/>
    <Route path='/Projects' element={<Projects/>}/>
    <Route path='/Skills' element={<Skills/>}/>
    <Route path='/User/:userId' element={<UserProfile/>}/>
    <Route path='/Dashboard' element={<Dashboard/>}>
      <Route path='Profile' element={<Profile/>}/>
      <Route path='Settings' element={<Settings/>}/>
    </Route>

 
  </Routes>
  </Router> */
  
  }


    </>
  )
}

export default App