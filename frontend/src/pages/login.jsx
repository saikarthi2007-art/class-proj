import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../component/api";
import {jwtDecode} from "jwt-decode"


function Login(){

    
          
     const navigate = useNavigate(); 
     const[logindata,setlogindata] = useState({

     email :"",
     password :"" });

    const handlesubmit=async(e)=>{
    e.preventDefault();
    
    try{
     

      const response= await API.post("/api/auth/login",logindata)
      if(response.data.success === true){

      const decode=jwtDecode(response.data.token)

      localStorage.setItem("token",response.data.token)

      if (decode.role==="admin"){
         alert("login success");
        navigate("/admin/dashboard",{state: response.data.user})
      }
      else{
        alert("login success");
        navigate("/dashboard",{state: response.data.user})
      }
       
      }
    }
    catch(error){
      console.log(error.response.data)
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
    <input type="email" placeholder="you email " required name ="email" onChange={handlechange}/>
    <input type="password" placeholder="you password " required name ="password" onChange={handlechange} />
    <button type="submit" >submit</button>
    

  </form>
      
   );


}
export default Login;
