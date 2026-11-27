import {  useLocation, useNavigate } from "react-router-dom";
import { registerschema } from "../component/FormSchema/registerscheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

function Register() {
     const navigate = useNavigate();
     
     const {register,handleSubmit,formState:{errors}} = useForm({
     resolver :zodResolver(registerschema)

    })
function OnSubmit1(data){
    console.log(data);
    alert("register successs  .. 🤣🤣");
    navigate("/",{state:data})
}
function Location(data){
    console.log(data)
}


    return ( 

    <form onSubmit={handleSubmit(OnSubmit1)} >
    <input type="text" placeholder="enter you name " required  {...register("name")}/>
     <p>{errors.name?.message}</p>
     <input type="email" placeholder="enter you email" required  {...register("email")}/>
     <p>{errors.email?.message}</p>
     <input type="password" placeholder="enter you password " required  {...register("password")}/>
     <p>{errors.password?.message}</p>
     <input type="number" placeholder="enter you age " required  {...register("age")}/>
     <p>{errors.age?.message}</p>
     <button type="submit">submit ....</button>
  </form>
     );
}

export default Register;