import { useState , useRef } from "react";

export default function Usernames () {

    const username = useRef(null) ; // so this is take refrence of the variable 

    const [userDB , setUserDB] = useState([]) ; // storage 
    
    const getNameInDB = () => { // handler
        
        const name = username.current.value ; // now we get value from refrence 
        
        if(!name.trim()) return ; // again this check empty or not 


        setUserDB([...userDB , name]) ;  // now put the refrence value in the array 

        username.current.value = '';  // now we clear the input box 

    }

    return (
        <div className="container">
            <h1>User Details </h1>

            <label htmlFor="username">Username</label>
            <input id="usernane" type="text"  ref={username} placeholder="Type here" />
            <button onClick={getNameInDB}>Save</button>
            
            
            <ol>
                {userDB.map((user , index) => (
                    <li key={index} > {user} </li>
                ) )}
            </ol>
        </div>
    )
 }