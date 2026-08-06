import { useState , useRef } from "react";

export default function PractUserInputUseRef() {
    const user = useRef(null) ;

    const [usernamelist , setusernamelist] = useState([])

    const putNameInDB = () => {
        const name = user.current.value ;

        if(!name) return ;

        setusernamelist([...usernamelist , name]) 

        user.current.value = '';
    }

    return (
        <>
        <div>
            <h1 style={{textShadow : '2px 3px 3px white '}}>Pls Enter Your Name</h1>
            <input type="text" name="name" placeholder="Type here" ref={user} />
            <button type="submit" onClick={putNameInDB} >Submit</button>

            <h1>See Resut</h1>
            <ul>{usernamelist.map((usersname , index) => (<li key={index} > {usersname} </li>))} </ul>
        </div>
        </>
    )



}