
var phone;

function add() {
    var num1 = 100;
    var num2 = 300;
    var result = num1 + num2;
    return result;
}

function Home() {
    return (
        <div>
            <h1>Home Page</h1>
        </div>
    )
}
function Express() {

    var message = "Frontend Development";
    var phone = "Samsung z Fold 8 ultra";
    return (
        <>

            <h1>Artificial Intelligence AI</h1>
            <hr />

            <h2>{50+70}</h2>

            <hr />

            <h2>{20*50}</h2>

            <hr />
            <p>{message}</p>

            <hr />
            <h1>{phone}</h1>

            <hr />
            <h1>{add()}</h1>

         <Home/>

            </>

            
       
    )
    



}

export default Express;