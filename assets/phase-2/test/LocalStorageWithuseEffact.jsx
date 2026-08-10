        import { useState , useRef , useEffect } from "react";


export default function LocalStorageWithuseEffact () {

    const username = useRef(null) ; // this is ref use to store state but in control
    const useremail = useRef(null) ; 

    const [dBUsersList , setDBUsersList] = useState(() => {
        const fulluser = localStorage.getItem('users') ; /* fulluser is variable array get value 
        from the localStorage giving the key name 'users'  */
        return fulluser ? JSON.parse(fulluser) : [] ;    //. now we check if you have user give in obj not empty 
    }) ;


    useEffect(() => {
        localStorage.setItem('users' , JSON.stringify(dBUsersList)) ; /* in this 
        time we save user in local storage and we say take users is key and that object to string
        and store after you get string so local only store string not object  */
    } , [dBUsersList]) // this time we say if any change in the userlist re render this 



    function extUserInput () {

        const name = username.current.value ;
        const email = useremail.current.value ;

        if(!name || !email  ) return  ;

        const user = {names : name , mail : email } ;
        
        setDBUsersList([...dBUsersList , user])

        username.current.value = '' ;
        useremail.current.value = '' ;
    }

    return (

        <div style={{padding : '50px'}} >
            <h1>User From </h1>
            <form onSubmit={extUserInput}>
                <input type="text" ref={username} placeholder="Enter Your Name" />
                <br /> <br /> 
                <input type="email" ref={useremail} placeholder="Enter Your Email" />
                <br /> <br />
                <button onClick={extUserInput} > Save User </button>
            </form>

            <ul>
                { dBUsersList.map((listuser , index) => ( <li key={index} > 
                    <span> {listuser.names}  </span>
                    <br />
                    <span>  {listuser.mail}  </span> 
                    </li> )) }
            </ul>
        </div>
    )

}