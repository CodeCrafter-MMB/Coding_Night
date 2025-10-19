import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Body from './components/Body'
import Login from './components/Login'
import Profile from './components/Profile'


async function handleLogin(){
  try {
    const result = await axios.post('http://localhost:3000/auth/login', 
     {
       email: 'mmb606@gmail.com',
      password: 'Shahzada 90'
     },
     {
      withCredentials: true 
     }
    )

     console.log(result)


  } catch (error) {
    console.log("ERROR " + error)
  }
}


async function getAllUsers(){
try {
    const result = await axios.get('http://localhost:3000/user/getAllUsers', {
      withCredentials: true,
    })
    console.log(result.data)

} catch (error) {
  console.log('Error' + error);
}

}

async function handleLogout(){
try {
  const result = await axios.post('http://localhost:3000/auth/logout', {}, {
    withCredentials: true
  })

  // dispatch(removeUser())

  console.log(result);
  
} catch (error) {
  console.log('ERROR'+ error );
  
}
}



function App() {
  

  return (

     <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    



  )
}

export default App
