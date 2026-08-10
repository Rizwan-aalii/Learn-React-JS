import { useState , useEffect, use } from "react";
import { MoviesProps } from "./MoviesProps.jsx";

function MoviesAPI () {

    const [ moviesList , setMoviesList ] = useState(() => {
    }) ;
    const [loading , setLoading] = useState(true) ;
    const [errors , setErrors] = useState(null) ;

    useEffect(()=> {
        async function fetchMovies() {
        try {

            const response = await fetch('https://6a79ff46674f43f4db120ff6.mockapi.io/movies        ') ;
            if(!response.ok) {
                throw new Error("Enter Correct Api")
            }

            
            const data = await response.json() ;
            setMoviesList(data);

            
            
        } catch (error) {
            setErrors(error.message);
        } finally {
            setLoading(false) ;
        }
    }
    fetchMovies() ;
    } , []) ;

    if(loading) return <p> Loading..... </p>
    if(errors) return <p style={{color : 'red'}} > Somthing Happend In Server {errors}  </p>

    return (
        <>
        
        <h1>See All Movies</h1>

        {moviesList.map((movies) => (
            <MoviesProps key={movies.id}
             name={movies.name} 
             year={movies.year} 
             genre={movies.genre} />

        ))}
        </>
    )

}

export default MoviesAPI ;