import { use, useState } from "react";

 function PractUseriIputUsestate () {

    const [userInput , setUserInput] = useState('') ; // take input from user 

    const [storeUsers , setStoreUsers] = useState([]) // this is store all the users

    const UserStorage = () => {     // this is method for save all user one by one 

        setStoreUsers([...storeUsers , userInput]) ;  // this save new user with old 

        setUserInput('') ;  // this is clear input box for user 
    }


    return (
        <> 
        <div style={{padding : '30px'}} >
            <h1 style={{textShadow : '2px 3px 3px white '}} >Enter User Name</h1>
            <input type="text" name="username" value={userInput} onChange={(input) => setUserInput(input.target.value)} />
            <button onClick={UserStorage} >Save</button>

            <h1>See Users</h1>
            <ul>{storeUsers.map((users , index) => (<li key={index}> {users} </li>))} </ul> 
        </div>
        </>
    )
}

export default PractUseriIputUsestate ;