
function MoviesProps ({name , year , genre }) {
    return (
        <>
        <div style={{   height: '150px' , width : '150px' , border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '8px' }}>
        <h4> {name}   </h4>
        <h4> {year} </h4>
        <h4> {genre} </h4>
        </div>
        </>
    )
}

export {MoviesProps};