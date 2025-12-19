import React,{useState} from 'react'

function User() {
  const [user,setUser]=useState({name:"Beyza",surname:"Gündaş"});
  return (
    <div>
      <h2>User</h2>
      {user.name} {user.surname}
      <br/>
      <br/>
      <div>
        <button onClick={()=>setUser((prev)=>({...prev,name:"Şafak"}))}>
          İsmi Değiştir
        </button>
         <button onClick={()=>setUser((prev)=>({...prev,surname:"Yolalan"}))}>
          Soyismi Değiştir
        </button>
      </div>
    </div>
  )
}

export default User

