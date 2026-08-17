import { createContext , useState  } from "react";
import Data from "./data.jsx";

export const heroCon = createContext(null);

function Contextdata () {

    const [ heros , setHeros ] = useState([
        {id:1 , name:"Iron Man"} ,
    ])

    const firstPhaseHero = [
        {id: 2 , name : "Captain America"} ,
        {id : 3 , name : "Thor"} ,
        {id: 4 , name : "Hulk"} ,
        {id : 5 , name : "Black Widow"},
        {id : 6 , name : "HawKay"}
    ]
    const secondPhaseHero = [
        {id: 7 , name : "Spider Man"} ,
        {id: 8 , name : "SangChi"} ,
        {id : 9 , name:"Captain Marvel"},
    ]

    const all = [...firstPhaseHero , ...secondPhaseHero] ;

    const addHero = () => {
        setHeros([...heros , ...all]) ;
    }


    return (
        <>
        <heroCon.Provider value={{heros, setHeros, addHero}} >
            <h1>Welcome See Your Stars</h1>
            <Data  />

        </heroCon.Provider>

        </>
    )


}

export default Contextdata ;

