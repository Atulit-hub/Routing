import { useNavigate } from "react-router-dom"
import {useState} from "react"
export function Signup(){
    const navigate = useNavigate();
    const [name,setName] = useState(" ");
    const [password,setPassword] = useState(" ");

    function handleName(e){
        setName(e.target.value)
    }
    function handlePass(e){
        setPassword(e.target.value)
    }

    async function handle(){
        try{
            const res = await fetch("http://localhost:3000/signup",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({name,password})
            })
            
            if(res.ok){
                navigate("/Dashboard")
            }
            else{
                alert("user already exist")
            }
        }
        catch(err){
            alert("wrong")
        }
    }
    return(
        <>
        <h1>Sign up</h1>
        <input type="text" placeholder="enter name" onChange={handleName}></input><br></br>
        <input type="text" placeholder="enter password" onChange={handlePass}></input><br></br>
        <button onClick={handle}>submit</button>
        </>
    )
}