import { useEffect, useState } from "react";

function Joke(){
    
    let URL="https://official-joke-api.appspot.com/jokes/random";
    let getJoke=async()=>{
        let res=await fetch(URL);
        let json=await res.json();
        console.log(json);
        setJoke(json.setup);    
    }

    let[joke,setJoke]=useState([]);

    return(
        <>
        <h1>Rnadom Jokes</h1>
        <button onClick={getJoke}>Get Joke</button>
<h4>{joke}</h4>
        </>
    )


}
export default Joke;