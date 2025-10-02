import { useNavigate } from "react-router-dom"
export function Landing(){
    const navigate = useNavigate();
    return(
        <>
        <h1>Landing Page</h1>
        <button onClick={()=>
        navigate('/Signin')
        }>Signin</button>
        
        <button onClick={()=>
        navigate('/Signup')
        }>Signup</button>
        </>
    )
}