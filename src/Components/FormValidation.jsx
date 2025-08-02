import { useState } from "react";

export default function FormValidation(){
    const[email,setEmail]=useState('');
    const[error,setError]=useState('');

const  Validate=(e) =>{
    if(!email.includes("@")){
        setError("invalid email")
        return false;

    }
    else{
        setError('')
        return true;
    
    }
}
const handleSubmit=(e) =>{
    e.preventDefault();
    if(Validate()){
        alert(`Submitted:${email}`)
    }

};
return(

    <form onSubmit={handleSubmit}>
      <input name="email" onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email"/>
      {error && <p style={{ color:'red'}} >{error}</p>}
      <br />
      
      <button type="submit">Submit</button>
    </form>
) 
}   
