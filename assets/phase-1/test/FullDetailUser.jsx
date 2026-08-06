
import { use, useState  } from "react";

function FullDetailUser () {

    const [userDetails , setUserDetails] = useState({name : "" , email :"" }) // this is the object hold user fields name and email 

    const [listOfUser , setListOfUser] = useState([]); // this is the list of users multiples user 


    const UpdateUser = (data) => {
        const {name , value } = data.target ; // destructuring value basically extract value from data and spread in pcs

        setUserDetails({...userDetails ,   
            [name] : value })  // add user details 
    }

    function submitUser(data) { // get user to users list 
        data.preventDefault();   // hold page
        if(!userDetails.name || !userDetails.email ) return ; // check empty 

        setListOfUser([...listOfUser , userDetails]) ; // add new user to users list 
    
        setUserDetails({name : "" , email : "" }) // clear box 

    }

    return (
        <> 
        <div style={{padding : '50px'}}>
            <h2>User From</h2>
            
            <form onSubmit={submitUser}>

                <input type="text" 
                    name="name"
                    placeholder="Enter Your Name"
                    value={userDetails.name}
                    onChange={UpdateUser}
                 />

                 <br /><br /><br />

                 <input type="text" name="email" 
                 placeholder="Enter Your Email" 
                 value={userDetails.email}
                 onChange={UpdateUser}
                 />

                 <br /><br /><br />

                 <button type="submit" > Save user</button>

                <h3>All user's. </h3>
                <ul>
                    {listOfUser.map((userk , index) => (
                        <li key={index} > <strong> Name {userk.name} </strong> <strong> Email : {userk.email} </strong> </li>
                    ))}
                </ul>
            </form>
        </div>
        </>
    )
}

export default FullDetailUser