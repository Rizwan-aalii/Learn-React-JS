import { useContext } from "react";
import { heroCon } from './context.jsx'

function Data () {
    
    const {heros , addHero} = useContext(heroCon) ;

    return (

        <>
        
        <div>
            <h1>Marvel Star</h1>
            <button onClick={addHero} > add</button>
            {heros.map((her) => (

                <h3 key={her.id} > {her.name} </h3>
            ) )
            }
        </div>
        </>
    )
}

export default Data ;