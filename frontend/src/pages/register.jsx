import {  useLocation, useNavigate } from "react-router-dom";
import { registerschema } from "../component/FormSchema/registerscheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import API from "../component/api";

function Register() {
     const navigate = useNavigate();
     
     const {register,handleSubmit,formState:{errors}} = useForm({
     resolver :zodResolver(registerschema)

    })
const OnSubmit1=async(data)=>{
    console.log(data);
    try{
        const response=await API.post("/api/users/register",data)
            if(response.data.success===true){
            alert("Register Success")
            navigate("/")
            }
            else{
                console.log(response.data)
            }
        }
    catch(error){
        alert("Registration Failed")
        console.log(error.response.data)
    }
}
function Location(data){
    console.log(data)
}


    return ( 
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-400 to-black p-4">
        
    <form onSubmit={handleSubmit(OnSubmit1)} className=" bg-white p-8 rounded-xl w-full max-w-md flex flex-col gap-2 shadow-[0_0_50px_rgba(0,0,0,0.3)]" >
        <h1 className="font-bold text-center mb-2.5 text-2xl ">Register Page</h1> <br />
     Name <br />
    <input type="text" placeholder="enter you name " required  {...register("name")}
    className="w-full border border-gray-300 rounded-lg p-2 outline-none "/>
     <p>{errors.name?.message}</p>
     Email <br />
     <input type="email" placeholder="enter you email" required  {...register("email")}
     className="w-full border border-gray-300 rounded-lg p-2 outline-none "/>
     <p>{errors.email?.message}</p>
     Password <br />
     <input type="password" placeholder="enter you password " required  {...register("password")}
     className="w-full border border-gray-300 rounded-lg p-2 outline-none "/>
     <p>{errors.password?.message}</p>
     Age <br />
     <input type="number" placeholder="enter you age " required  {...register("age")}
     className="w-full border border-gray-300 rounded-lg p-2 outline-none "/>
     <p>{errors.age?.message}</p>
     <button type="submit" className="w-full bg-red-600 text-white font-semibold p-3 rounded-lg">SUBMIT</button>
  </form>
  </div>
  
     );
}

export default Register;