import { useState } from "react";

function DataInput () {
    const [name , setName] = useState('') ;  // this is for input value name coming from user 

    const [storename , setStorename] = useState([]) // this is store all the name in array all new and olderone 

    function getname () {  // this method this check if user enter nothing so return not add empty input 
        if(name.trim() === '') return ; // this im check if user enter nothig enter so return don't add 

        setStorename([...storename , name]) // now we merge the array user name and already store name 

        setName('') // now we clear the input after enter the val 
    }

    return (
        <>
        <h2>Store Value's</h2>


           <div style={{padding : '50px'}}>
             <h2>What is your name </h2>             
             <input type="text"
              placeholder="Type here" 
               value={name} 
                onChange={(e) => setName(e.target.value)} /> {/* this method get value from input */}
                <button onClick={getname}>Add In Store Value's</button> 
            <p>Welcome on our Page <strong> {name} </strong></p>



            <ul> {storename.map((name , index) => (
                <li key={index} > {name} </li>
            ) )} </ul>
           </div>
            
        </>
    )
}

export default DataInput ;