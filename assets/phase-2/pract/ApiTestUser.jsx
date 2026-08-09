import { useState , useEffect } from "react";
import {UiOfEmployee} from './empolyeeProps.jsx' ;

function ApiTestUser () {

    const [employeeList , setEmployeeList] = useState([]) ;
    const [loader , setLoader] = useState(true) ;
    const [error , setError] = useState(null) ;

    useEffect(() => {

        async function EmpolyeeFetch () {
            
            try {
                
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if(!response.ok) {
                    throw new Error("Enter Correct Address of API");
                }

                const data = await response.json() ;

                setEmployeeList(data) ;


            } catch (error) {
                setError(error.message)
            } finally {
                setLoader(false) ;
            }
        }
        EmpolyeeFetch() 
    } , []);

    if(error) return <p style={{color : 'red'}} > Error : {error} </p>
    if(loader) return <p> Data Loading.....  </p>

    return(
        <>
        <h1> See users</h1>

        {employeeList.map((emp) => (
            < UiOfEmployee key={emp.id} name={emp.name} email={emp.email} number={emp.phone} website={emp.website}  />
        ) )}

        {/* <ul> {employeeList.map((emp) => ( <li key={emp.id}> <span>username {emp.name} </span>
        <span> {emp.email} </span>
        <span> {emp.phone} </span>
         </li> ))} </ul> */}


        
        </>
    )

}

export default ApiTestUser ;