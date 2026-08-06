
function Map () {
    const fruist = ['apple ' , 'Mango' , 'Banana'];

    const moreFruits = ["Chess" , "Barry" , "Melon" ]

    const fullarr = [...fruist , ...moreFruits] ; // use Spread Operator to join two Array 

    const newarr = [...fullarr , "Orange"]

    return (
        <> 
        <h1>Welcome On Nothing Fruits </h1>
        <ul> {fruist.map((frt ,index) => (
            <li key={index}> {frt} </li>
        ) )} </ul>

        <h1>More New Item Added Check ! </h1>
        <ul> {fullarr.map((nev , ind) => (
            <li key={ind} > {nev} </li>
        ) )} </ul>
        </>
    )
}

export default Map ;