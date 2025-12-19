import React, {useState} from 'react'
import User from "./components/User";
import Counter from "./components/Counter";
import Colors from "./components/Colors";
import Form from "./components/Form";
import Users from "./components/Users";

function App() {
  const[isVisible,setIsVisible]=useState(true);
  //console.log(process.env.NODE_ENV); // "development" yazmalı
  return (
    <div>
      {/*{ isVisible && <Counter/>}
      <button onClick={()=>setVisible(!isVisible)}>Göster/Gizle</button>*/}
      <Users/>
     
    </div>
    
    );
  
 
}

export default App;
