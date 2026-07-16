import { useEffect, useState } from "react"
import { getAllUsers } from "../services/userService";

export const User=()=>{

    let[user,setUser]=useState([]);

    let onLoad=()=>{
        getAllUsers()
         .then(res=>setUser(res.data))
         .catch(err=>console.error(err));
    }

    useEffect(()=>{
        onLoad();
    },[user])

    return(
       <> 
          <div className="container">
            <table className="table table-dark table-hover">
                <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>UserName</th>
                    <th>Email</th>
                    <th>Contact</th>
                    <th colSpan={2}>Action</th>
                </tr>
                </thead>
                <tbody>
                    {user.map(user=>(
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>
                                <button className="btn btn-warning">Edit</button>
                                <button className="btn btn-danger">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
          </div>
       </>
    )
}