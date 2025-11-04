import {toast} from 'react-toastify';
function Login(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const onLogin=async()=>{
        if(email.length==0){
            toast.warn("Email is Required...");
        }
        else if(password.length==0){
            toast.warn("Password is Required");
        }else{
            const result=await loginuser(email,password);
            console.log(result);
            if(result.status=="success"){
                // Access Granted
                console.log("Login Successfull...");
                toast.success("Welcome to Application");

                const {token}=result.data;
                sessionStorage.setItem("Token",token);
                navigate("/home");
            }else{toast.warn("Invalid Credentials, Try Again..");}
        }
    }


    // Taking input of email, password from UI
    return(<>
    <h1>Login Page</h1>
    <div>
        <label>Email: </label>
        <input onClick={(e)=>setEmail(e.target.value)} type="email" placeholder="abc123@gmail.com"/>
    </div>
    <div>
        <label>Password: </label>
        <input onClick={(e)=>setPassword(e.target.value)} type="password" placeholder="Abc@123"/>
    </div>
    <button onClick={onLogin}>Login</button>
    Don't Have An Account Yet? <Link to="/register">Register</Link>
  </>);
}
export default Login;