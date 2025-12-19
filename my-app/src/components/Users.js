import React,{useEffect,useState} from 'react';
import axios from 'axios'; 

function Users() {
    const[users,setUsers]=useState([]);
    const[loading,setLoading]=useState(true);
    const[posts,setPosts]=useState([]);
    useEffect(()=>{
        (async ()=>{
        try{
        const {data: users}=await axios("https://jsonplaceholder.typicode.com/users");
         const{data: posts}=await axios(`https://jsonplaceholder.typicode.com/posts?userId=${users[0].id}`);
        console.log("users: ",users);
        console.log("posts: ",posts);
        setUsers(users);
        setPosts(posts);
        setLoading(false);
        }
        catch(error){
            console.log("error",error);
        }
        })()
      {/* axios("https://jsonplaceholder.typicode.com/userss")
        .then(
            (res)=>{setUsers(res.data);
            
            axios(`https://jsonplaceholder.typicode.com/posts?userId=${res.data[0].id}`)
            .then((res)=>setPosts(res.data));
        
    })
        .catch((error)=>console.log("error: ",error))
        .finally(()=>setLoading(false));*/}
        //getData();
    },[]);
    const getData= async () => {
        try{
        const {data: users}=await axios("https://jsonplaceholder.typicode.com/users");
         const{data: posts}=await axios(`https://jsonplaceholder.typicode.com/posts?userId=${users[0].id}`);
        console.log("users: ",users);
        console.log("posts: ",posts);
        setUsers(users);
        setPosts(posts);
        setLoading(false);
        }
        catch(error){
            console.log("error",error);
        }
    }
  return (
    <div>
      <h2>Users</h2>
      <ul>
        {loading &&<div>Yükleniyor...</div>}
        {
            users.map(user=>
                <li key={user.id}>{user.name}</li>
            )
        }
      </ul>
      <h2>Posts</h2>

       <ul>
        {loading &&<div>Yükleniyor...</div>}
        {
            posts.map(post=>
                <li key={post.id}>{post.title}</li>
            )
        }
         </ul>

    </div>
  )
}

export default Users
