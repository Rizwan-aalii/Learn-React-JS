
import { BrowserRouter , Routes , Route , Link } from "react-router-dom";

function Home () {
    return (<div>
        <h1>Hello Welcome In Home</h1>
        <h2>🏠 Home Page</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloremque placeat alias quaerat repudiandae?</p>

    </div>)
}

function About () {
    return (<div>
        <h1>Hello Welcome In About</h1>
        <h2>📖 About Page</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloremque placeat alias quaerat repudiandae?</p>

    </div>)
}

function Contact () {
    return (<div>
        <h1>Hello Welcome In Contact</h1>
        <h2>📞 Contact Page</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloremque placeat alias quaerat repudiandae?</p>

    </div>)
}


export default function Routers() {
    return (
       <>
       
        <BrowserRouter>
        
        <nav >
            <Link to="/" > Home</Link>
            <Link to="/about" >About</Link>
            <Link to="/contact" >Contact</Link>
        </nav>

        <div>
            <Routes>
                <Route path="/" element={ < Home /> }  / >
                <Route path="/about" element={ < About />  }  / >
                <Route path="/contact" element={ < Contact /> } / >
            </Routes>
        </div>

        </BrowserRouter>
       </>
    );
}