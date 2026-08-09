

function UiOfEmployee ({name , email , number , website}) {
    return (
        <>
        <div style={{   height: '240px' , width : '350px' , border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '8px' }}>
        <h4> {name} </h4>
        <h4> {email} </h4>
        <h4> {number} </h4>
        <h4> {website} </h4>
        </div>
        </>
    )
}

export {UiOfEmployee};