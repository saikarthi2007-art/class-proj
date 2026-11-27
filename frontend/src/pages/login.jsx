import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";


function Login(){
          
     const navigate = useNavigate(); 
     const location=useLocation()  
     const[logindata,setlogindata] = useState({

     username :"",
     password :"" });

     const registerdata=location.state

   function handlesubmit(e){
    e.preventDefault();
    console.log("register data",registerdata)
    console.log("login data",logindata)
    if(logindata.username===registerdata.name && logindata.password===registerdata.password){
      console.log("Success")
      navigate("/dashboard",{state:logindata})
    }
    else{
        console.log("Invalid credentials")
    }
   }

    function handlechange(e) {
      e.preventDefault();
      setlogindata({
        ...logindata,
        [e.target.name]:e.target.value,
      });
    }
    
   
  return(
  <form onSubmit={handlesubmit} >
    <input type="text" placeholder="you name " required name ="username" onChange={handlechange}/>
    <input type="password" placeholder="you password " required name ="password" onChange={handlechange} />
    <button type="submit" >submit</button>
    

  </form>
      
   );


}
export default Login;




