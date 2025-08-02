import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
function UserProfile() {
    const { userId }=useParams();
    const [user,setUser]= useState(null);
    useEffect(()=>{
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data))
    }, [userId]);
     if (!user) {
    return <p>Loading user profile...</p>;
    }
    return(
        <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
        </div>
    );
    
}


export default UserProfile