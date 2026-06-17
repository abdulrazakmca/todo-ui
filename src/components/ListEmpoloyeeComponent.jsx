import React,{useEffect, useState} from 'react'
import EmployeeService, { deleteEmployeeService } from '../services/EmployeeService';
import {useNavigate} from 'react-router-dom';
export default function EmployeeComponent() {
    const employees = [
        {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com'
        },
        {
            id: 2,
            firstName: 'Jane',
            lastName: 'Smith',
            email: 'jan.smith@example.com'  
        },
        {
            id: 3,
            firstName: 'Bob',
            lastName: 'Johnson',
            email: 'bob.johnson@example.com'
        }
    ];

    const [employeeList, setEmployeeList] = useState([]);

    useEffect(()=>{
        getEmployee();
    },[]);
   // const [employeeList, setEmployeeList] = React.useState(employees);
   const navigator = useNavigate();

   function getEmployee(){
            //setEmployeeList(employees);
            //fetch data from backend and update the state variable with the data from backend.
            console.log("useEffect called");
            // axios.get("http://localhost:8080/api/ems/all").then((response)=>{
            //     console.log("Data fetched from backend"+response.data);
            // }).catch((error)=>{
            //     console.log(error);
            // });
            EmployeeService().then((response)=>{
               // console.log("Data fetched from backend"+response.data);
                setEmployeeList(response.data);
            }).catch((error)=>{         
                console.log(error);
            });
   }
   function addNewEmployee(){
    //To navigate one page to another page we can use useNavigate hook from react-router-dom package.
    //navigate to add employee component
    console.log("Add new employee button clicked");
    navigator("/add-employee");
   }

   function handleUpdate(id){
    console.log("********************8"+id);
         navigator(`/edit-employee/${id}`);
     // navigate(`/edit-employee/${id}`);
   }

   function handleDelete(id){
    console.log("delete log"+id)
    deleteEmployeeService(id).then((response)=>{
        console.log("delete response", response.data);
        // refresh list after successful delete
        getEmployee();
    }).catch((err)=>{
        console.error(err);
    });
   
   }

  return (
    <div className='container'>
        <h2 className='text-center'>Employee List</h2>
        <button className="btn btn-primary mb-2" onClick={addNewEmployee}>Add Employee</button>
        <table className='table table-bordered table-striped'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Actions</th>
                </tr>
            </thead>            
            <tbody>
                {
                    employeeList.map(employee=>
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.email}</td> 
                            <td><button className='btn btn-info me-2' onClick={()=>handleUpdate(employee.id)}>Edit</button>
                                
                                <button className='btn btn-info' onClick={()=>handleDelete(employee.id)}>Delete</button>
                            </td>
                          
                        </tr>
                    )
                }   
            </tbody>
        </table>
    </div>
  )
}
