
import React,{ useState } from 'react';
import './App.css';
import UserDetail from './Components/UserDetail';
import UserList from './Components/UserList';

function App() {
  const[activeUserId,setActiveUserId]= useState(null);

  return (
    <div className='App'>
      Active User ID:{activeUserId};
      <div><UserList setActiveUserId={setActiveUserId}/></div>
      <div>{activeUserId && <UserDetail activeUserId={activeUserId}/>}</div>
    </div>
  );
}

export default App;
