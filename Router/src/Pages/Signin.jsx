import {useNavigate} from 'react-router-dom'
import {useState} from 'react'
export function Signin(){
    const navigate = useNavigate()
    const[name,setName] = useState(" ")
    const[password,setPassword] = useState(" ")

    function handleName(e){
        setName(e.target.value);
    }
    function handlePass(e){
        setPassword(e.target.value);
    }
    async function change(){
        try{
            const res = await fetch("http://localhost:3000/signin",{
                method:'POST',
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify({name,password})
            });
            const data = await res.json();
            if(res.ok){
                navigate('/Dashboard')
            }
            else{
                alert(data.messsage);
            }
        }
        catch(err){
            alert("something went wrong"+err)
        }
    }
    return(
        <>
        <h1>signin Page</h1>
        <input type="text" placeholder='enter your name' onChange={handleName}></input><br></br>
        <input type="text" placeholder='enter your password' onChange={handlePass}></input><br></br>
        <button onClick={change}>Submit</button>
        </>
    )
}