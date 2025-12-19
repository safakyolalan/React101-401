import React,{useState,useMemo,useCallback} from 'react'
/*
import User from './User';
*/
import Header from './Header';


function Counter() {
    const[count,setCount]=useState(0);
    const[amount,setAmount]=useState(1);
    /*
    const[name,setName]=useState("Ahmet");
    */
    console.log("Counter component re-render.");
    /*
    const userData=useMemo(()=>{
        return {
        id:1,
        name,
        }
    },[name])
    */
   const increment=useCallback(()=>{
     setCount((prev)=>prev+amount);
   },[amount])
  return (
    <div>
     {/*
     <User data={userData}/>
     */}
      <Header increment={increment} />
      <hr/>
      <h2>{count}</h2>
      <button onClick={increment}>Arttır</button>
      <hr/>
      <div>Amount+{amount}</div>
      <button onClick={()=>setAmount(1)}>+1</button>
      <button onClick={()=>setAmount(3)}>+3</button>
      <button onClick={()=>setAmount(5)}>+5</button>
      {/*
      <button onClick={()=>setName(name ==="Ahmet" ? "Mehmet":"Ahmet")}>Set Name</button>
      */}
    </div>
  )
}

export default Counter
