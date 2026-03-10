import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { NavLink, useNavigate } from 'react-router-dom';
const student = () => {
  let navigate = useNavigate();

  let [allstu,setallstu] = useState([]);
  useEffect(()=>{
    axios
    .get("http://localhost:3000/student")
    .then(response=>{
        setallstu(response.data)
      
    })
   },[])
    let stuDelete=(stu)=>{
     axios
    .delete("http://localhost:3000/student/" +stu.id )
    .then(response=>{
        // setallstu(prev=>prev.filter(item=>item.id!=stu.id));
        setallstu(prev=>prev.filter(item=>item.id!=stu.id));

  })
}
 let stuEdit=(stu)=>{
    navigate("/student/edit/"+stu.id)
  }

  return (
 <>
 <div className='container'>
  <div className='row'>
    <div className='col-md-12 my-5'>
       <br/>
            <NavLink to='/student/add' className='btn btn-danger'> Add new student</NavLink>
            <br/>
            <br/>
            <table className='table table-dark'>
              <thead>
                <tr>
                  <th>#</th>
                      <th>Name</th>
                        <th>fee</th>
                        <th>class</th>
                         <th>Edit</th>
                         <th>Delete</th>
                </tr>
              </thead>
              <tbody>
                 {
                    allstu.map((item,index)=><tr>
                      

                      
                        <td>{index+1}</td>
                        <td>{item.name}</td>
                        <td>{item.fee}</td>
                        <td>{item.class}</td>
                     <td>
                        <button onClick={()=>stuEdit(item)} className='btn btn-success'>Edit</button>
                     </td>
                     <td>
                        <button onClick={()=>stuDelete(item)} className='btn btn-secondary'>Delete</button>
                     </td>
                    </tr>)
                   }
                </tbody>
           
            </table>

    </div>
  </div>
 </div>
 
 </>
  )
}

export default student