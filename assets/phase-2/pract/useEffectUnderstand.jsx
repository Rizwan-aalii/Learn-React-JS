
import { useState , useEffect } from "react";

 export default  function UseEvv () {
    const [genre , setGenre] = useState('Action')  ;

 useEffect(()=> (
    console.log('movie Genre : ' , genre) 

 ) , [genre])

 const handlebtn = () => {
    setGenre('comedy')
 }

 return (
    <>
    <h1>Movie Genre {genre} </h1>
    <button onClick={handlebtn}  > chnage </button>
    </>
 )
 }