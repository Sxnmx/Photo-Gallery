
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";

function Hero() {
    return (
        <div>
            <h1>Hero Page</h1>
            <Link to="/about">About Page</Link>
        </div>
    );
}

function About() {
    return (
        <div>
            <h1>About Page</h1>

         <Link to="/">Go to Hero Page</Link>
        </div>
    );
}

function Home() {
    return(
        <BrowserRouter>
        
        <Routes>

            <Route path="/" element={<Hero/>}/>

            <Route path="/about" element={<About />}/>
            
            <Route path="/" element={<Contact />}/>
        </Routes>

        </BrowserRouter>
    );

}

function Contact () {
    return(

<div>
    <h1>Contact</h1>

    <Link to="/about">Contact</Link>
</div>
    );
}

export default Home;