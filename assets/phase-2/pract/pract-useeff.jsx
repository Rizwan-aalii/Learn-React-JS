import { useRef , useState , useEffect } from "react";

function PractUseEff () {
    
    const [herosList , setHerosList] = useState(()=> {
        const mainuser = localStorage.getItem('hero') /* this user store in mainuser that main user 
        give that to userlist */ 
       return mainuser ? JSON.parse(mainuser) : [] ;  // if have user give not return empty arr
    })



    const heroNames = useRef(null) ;    

    useEffect(() => {
        localStorage.setItem('hero' , JSON.stringify(herosList))
    } ,[herosList])



    const getallHero = () => {
        const gethero = heroNames.current.value ;

        if(!gethero) return ;

        setHerosList([...herosList , gethero])

        heroNames.current.value = '' ;
    }


    return(
        <>
        <div>
            <h1>Enter Your Hero Name </h1>
            <label htmlFor="heroname">Hero Name</label>
            <input type="text" ref={heroNames} placeholder="Enter Here" />
            <button onClick={getallHero } > Save Hero </button>
        </div>

        <div>
            <h2>See Your Hero Names </h2>
            <ul> {herosList.map((hero ,index) => (
                <li key={index} > {hero} </li>
            ))} </ul>
        </div>
        </>
    )
}

export default PractUseEff ;