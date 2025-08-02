import { useState } from "react";

export default function ControlledForm(){
    const[form,setForm]=useState({email:'',password:''});
    const[submittedData,setsubmittedData]=useState(null);

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }
    
    const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form)
    

  };
  const handleClick=() =>{
    setsubmittedData(form);
   
  };
  
  
    
  
  return(
    <>
   
    <form onSubmit={handleSubmit}>
      <label>Email:</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter your email"/>
      <label>Password:</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Enter password"/>
      <button  onClick={handleClick} type="submit">Submit</button>
    </form>
    {submittedData &&(
        <div >
            <h1>Email:{submittedData.email}</h1>
            <h1>Password:{submittedData.password}</h1>
            
    

        </div>
    )
    }
    

    
    </>
    
    
  )
}