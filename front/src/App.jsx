import React from 'react'
import {Route,Routes} from 'react-router-dom';
import Home from '../src/Pages/home'
import Header from './compaints/Header';
import Student from '../src/Pages/student'
import Addstudent from './Pages/Addstudent';

const App = () => {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/student' element={<Student/>}></Route>
      <Route path='/student/add' element={<Addstudent/>}></Route>
        <Route path='/student/edit/:id' element={<Addstudent/>}></Route>
    </Routes>
    </>
  )
}

export default App