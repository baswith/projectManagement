import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import '../bootstrap.min .css'
import Home from './Pages/Home'
import Header from './Components/Header'
import { ToastContainer, toast } from 'react-toastify';
import {Route,Routes} from 'react-router-dom'





function App() {


  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"

      />

    <Header />
    <Routes>
      <Route path='/' element={<Home />} ></Route>
    </Routes>


    </>
  )
}

export default App
