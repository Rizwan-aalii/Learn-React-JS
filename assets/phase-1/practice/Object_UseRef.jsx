import { useState , useRef , useEffect } from "react";

export default function ObjectRef () {
    const username = useRef(null) ;
    const useremail = useRef(null) ;
    const usernumber = useRef(null) ;
    const img = useRef(null);

    const [dBUsersList , setDBUsersList] = useState([]) ;


    function extUserInput () {

        const name = username.current.value ;
        const email = useremail.current.value ;
        const number = usernumber.current.value ;

        if(!name || !email || !number) return  ;

        const user = {names : name , mail : email , contact : number} ;
        
        setDBUsersList([...dBUsersList , user])

        username.current.value = '' ;
        useremail.current.value = '' ;
        usernumber.current.value = '' ;

    }

    const removelast = 
    // useEffect(() => {
    //     console.log(dBUsersList);

    //     dBUsersList.pop() ;
    //     console.log(dBUsersList) ;
    // } , [ ]) ;

    () => {
        console.log(dBUsersList);

        dBUsersList.pop() ;
        console.log(dBUsersList) ; }

    return (
        <>
        
        <div>
            <h1>Fill The Cerdiantails </h1>
            <label htmlFor="username">UserName</label>
            <input type="text" placeholder="Type here" ref={username}  />

            <br /> <br /> <br />
            
            <label htmlFor="useremail">UserEmail</label>
            <input type="text" placeholder="Type here" ref={useremail}/>

            <br /> <br /> <br />

            <input type="number" placeholder="enter Your Number" ref={usernumber} />

            <br /> <br /> <br />

            <input type="file"  ref={img} />
            

            <br /> <br /><br />

            <button onClick={extUserInput}>Save</button>

            <h1>See User's</h1>
            <ul> {dBUsersList.map((users , index) => (<li key={index} > 
               <pre> 
                <span>UserName:{users.names}</span>   
               <span> UserEmail : {users.mail} </span>
               <span> User No. : {users.contact} </span>  </pre>
                </li>) )} </ul>

                <button onClick={removelast} > delete Last </button>
        </div>
        </>
    )

}