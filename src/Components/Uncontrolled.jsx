import { useRef } from "react";

export default function UncontrolledForm(){
    const inputRef=useRef();
    const handleSubmit=(e)=>{
        e.preventDefault();
        alert(`Value:${inputRef.current.value}`);
    };
    return(
        <form onSubmit={handleSubmit}>
            <input ref={inputRef} type="text" placeholder="Enter the email"/>
           
            <button type="submit">Button</button>
        </form>
    )
}