import { useState , useEffect } from "react";

function ApiDataForUse () {

    const [userlist , setUserList] = useState([]) ; // this is actual store user
    const [loaduser , setLoadUser] = useState(true) ; // this is store user load state 
    const [error , setError] = useState(null) ; // now we give your err if api failed to get user

    useEffect(() => {     // use effect 
        async function fetchUserList () {

            try {   // try block 
                
                const resultusers = await fetch('https://jsonplaceholder.typicode.com/users'); /*
                this time im calling apis to serve me a data */

                if(!resultusers.ok) {    // if i don't get user i throw err 
                    throw new Error("Failed to Loading user");  // this throw err
                }
                    console.log( " List :  " , resultusers) ;
                const data = await resultusers.json() ; // this is converting js object 
                console.log(data) 
                setUserList(data) ; // now store the acutal object fo user 

            } catch (err) {
                setError(err.message) ;
            } finally {
                setLoadUser(false) ;
            }
        }

        fetchUserList() ;
    } , [])

    if(loaduser) return <p>Loading Users.....</p>
    if(error) return <p style={{color : 'red'}} > Failed Error :  {error    } </p>

    return (

        <>
        
        <div >
            <h2>Live See Users List</h2>
            <ul> {userlist.map((user) => ( <li key={user.id} >
                <strong> {user.name} </strong>
                {user.email}
            </li> ))} </ul>
        </div>
        </>
    )


}

export { ApiDataForUse };