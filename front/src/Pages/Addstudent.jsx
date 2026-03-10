import React from 'react'
import axios from 'axios';
import { useFormik } from 'formik'
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom'
const Addstudent = () => {
   let param= useParams();
  let navigate = useNavigate();
  let [stu,setstu] = useState({
    
        name: "",
        fee : "",
        class : ""
       
  })
useEffect(()=>{
   if(param.id){
    axios
    .get("http://localhost:3000/student"+param.id)
    .then(response=>{
        setstu(response.data)
    })
   }
},[])
 useEffect(()=>{
    if(param.id){
         axios
        .get("http://localhost:3000/student/"+param.id)
        .then(response=>{
            // console.log(response.data)
            setstu(response.data)
        })
    }
 })
  let stufrm= useFormik({
    enableReinitialize : true,
    initialValues: stu,
    onSubmit : (FormData)=>{
      if(param.id){
             axios
        .put("http://localhost:3000/student/"+ param.id,FormData)
        .then(response=>{  
           navigate("/student")     
        })
      }else{
          axios
        .post("http://localhost:3000/student",FormData)
        .then(response=>{
           navigate("/student")
        })
      }
    }
  })
  return (
   <>
      <div className='container'>
        <div className='row'>
            <div className='col-md-8 offset-3'>
                <form onSubmit={stufrm.handleSubmit}>
                <br/>
                <h4> {param.id ? 'Edit' : 'Add'} student</h4>
                <div className='my-3'>
                    <label>Name</label>
                    <input value={stufrm.values.name} type='text' onChange={stufrm.handleChange} name='name' className='form-control'></input>
                </div>
                <div className='my-3'>
                    <label>class</label>
                    <input  value={stufrm.values.class} type='text' onChange={stufrm.handleChange} name='class' className='form-control'></input>
                </div>
               
                <div className='my-3'>
                    <label>fee</label>
                    <input type='text' value={stufrm.values.fee} onChange={stufrm.handleChange} name='fee' className='form-control'></input>
                </div>
                    <button type='submit' className='btn btn-primary'>{param.id ? 'update' : 'Add'}</button>
            </form>
            </div>
        </div>
    </div>
   </>
  )
}

export default Addstudent