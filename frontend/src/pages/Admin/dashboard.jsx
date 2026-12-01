import { useState } from "react";
import { useEffect } from "react";
import { useInsertionEffect } from "react";
import API from "../../component/api";
import { tr } from "zod/v4/locales";

function AdminDashboard() {
    const [userData,setUserdata]=useState([])
    useEffect(()=>{
        const getData=async()=>{
            try{
                const response= await API.get("/api/users/getusers")
                if(response.data.success===true){
                    setUserdata(response.data.data)
                }else{
                    console.log("no data")
                }
            }
            catch(error){
                console.log(error.response.data.message)
            }
        }
        getData()
    },[])
        
    return (  
        <div>
            <h1>Admin Dashboard</h1>
            <table>
                <thead>
                    <tr>
                    <th>S.no</th>
                    <th>id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>age</th>
                    </tr>
                </thead>
                <tbody>
                    {userData.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>    
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default AdminDashboard;