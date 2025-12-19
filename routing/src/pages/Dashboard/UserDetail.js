import React, { useState,useEffect } from 'react'
import {Link, useLocation, useParams } from 'react-router-dom'

function UserDetail() {
  const {id}=useParams();
  const location=useLocation();
  const[user,setUser]=useState(location.state);
  //console.log(location.state);
 
  
  useEffect(()=>{
    
    if(!user?.id){
     fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
     .then((res)=>res.json())
     .then((data)=>setUser(data));
    }
  },[id,user])


  useEffect(()=>{
    if (location.state?.name === "biyza") {
      
     fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
     .then((res)=>res.json())
     .then((data)=>setUser(data));
    }
  },[id])


  return (
    <div>
      <h2>Kullanıcı Detayları</h2>
      {user && <pre> {JSON.stringify(user,null,2)}</pre>}
      <Link  to={`/users/${Number(id)+1}`} state={{name:"biyza"}}>Sonraki Kullanıcı</Link>
    </div>
  )
}

export default UserDetail
