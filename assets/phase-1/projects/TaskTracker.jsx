import { useState  } from "react";

export default function TaskTracker () {
    const [taskText , setTaskText] = useState('') ;

    const [task , settask ] = useState([]);

    function handler(e) {
        e.preventDefault() ; 
        if(!taskText.trim()) return ;

        settask([...task , {id : Date.now() , text : taskText}]) ;

        setTaskText('') ;
    }

    function handlerDelete (id) {

        settask(task.filter(tak => tak.id !== id))

    }

    return (
        <> 
        <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }} >
            <h2>My Task </h2>
            <form onSubmit={handler}>
                <input type="text" placeholder="Enter your Task" value={taskText} onChange={(e)=> setTaskText(e.target.value) } />
                <button type="submit">Add Task</button>
            </form>

            <ul>
                {task.map((task) => (
                    <li key={task.id}> {task} 
                    <button onClick={handlerDelete(task.id)}>❌</button>
                    </li>
                ))}
            </ul>

        </div>
        </>
    )

}