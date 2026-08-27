import { useEffect } from "react";
function Effects() {

    useEffect(() => {
        alert("Use Effect is Fun");
}, []);

return <h1>Hello React</h1>



}

export default Effects;