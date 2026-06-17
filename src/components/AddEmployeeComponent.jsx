import React, { useEffect } from 'react'
import { AddEmployeeService, UpdateEmployeeService } from '../services/EmployeeService';
import {useNavigate, useParams} from 'react-router-dom';
import { getEmployee } from '../services/EmployeeService';
export default function AddEmployeeComponent() {
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");

  const [errors, setErrors] = React.useState({
    firstName:"",
    lastName:"",
    email:""
  });

  //const handleFirstName=(e)=>setFirstName(e.target.value);
  //const handleLastName=(e)=>setLastName(e.target.value);
  //const handleEmail=(e)=>setEmail(e.target.value);
  // function handleFirstName(e){
  //   setFirstName(e.target.value);
  // }
  // function handleLastName(e){
  //   setLastName(e.target.value);
  // }
  // function handleEmail(e){
  //   setEmail(e.target.value);
  // }
  const navigate = useNavigate();
  function handleSaveEmployee(e){
    e.preventDefault(); //to prevent page refresh after form submission
    console.log("Save employee button clicked");
    const employeeObj = {firstName, lastName, email};
    console.log(employeeObj);
    if(validateForm()){
      
      if(id){
        console.log("**************Update Me*************");
        UpdateEmployeeService(id,employeeObj).then((response)=>{
          console.log("Employee Update successfully");
            navigate("/employees");

        }).catch((error)=>{
          console.error("Error updatine employee",error)
        })
      }
      else
      {
      AddEmployeeService(employeeObj).then((response)=>{
        console.log("Employee added successfully");
        console.log(response.data);
             }).catch((error)=>{
        console.log("Error saving employee:", error);
      });
        navigate("/employees");

    }
   
    }
  }

  


  function validateForm(){
    let isValid = true;

    //spread operator to create a copy of errors object
    const errorsCopy ={...errors};

    if(firstName.trim()) //not empty
    {
      errorsCopy.firstName='';
    }else {
      errorsCopy.firstName="First name is required";
      isValid=false;
    }

     if(lastName.trim()){
      errorsCopy.lastName='';
     }else{
      errorsCopy.lastName="Last name is required"
      isValid=false;
     }

     if(email.trim()){
      errorsCopy.email=""
     }else{
      errorsCopy.email="Email is required"
      isValid=false;
     }
     setErrors(errorsCopy);
     return isValid;
   }

   const { id } = useParams();
   function pageTitle(){
      if(id){
        return <h2 className='text-center'>Update Employee</h2>
      } else {
        return <h2 className='text-center'>Add Employee</h2>
      }
   }

  // function getEmployee(id){
   // axios.get("/api/ems/"+id).then((response)=>{
  //   getEmployee(id).then()

    // }).catch(error){
    //   console.log("Error"+error);
    // }
      useEffect(()=>{
        if(id){
          console.log(`95 AddEmployeeComponent useEffect here `+id);
          getEmployee(id).then((response)=>{
                console.log(response.data);
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
            }).catch(error=>{
               console.log("ERROR OCCURRED");
    console.log(error);
    console.log(error.response);
    console.log(error.response?.status);
    console.log(error.response?.data);           });
        }
      },[id]);
  // }

  return (
    <div className='container'>
      <br/>
      <br/>
      <div className='row'>
        <div className="card col-md-6 offset-md-3 offset-md-3">
           {/* <h2 className='text-center'>Add Employee</h2> */}
           {pageTitle()}
           <div className="card-body">
            <form>
              <div className='form-group mb-2'>
                <label className='form-label'>First Name </label>
                <input type="text" placeholder='Enter First Name' name="firstName"
                 className={`form-control ${errors.firstName ? 'is-invalid' : ''}`} value={firstName}
                 onChange={(e)=>setFirstName(e.target.value)}></input>
                {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
              </div>
              <div className='form-group mb-2'>
                <label className='form-label'>Last Name </label>
                <input type="text" placeholder='Enter Last Name' name="lastName"
                 className={`form-control ${errors.lastName ? 'is-invalid' : '' }`} value={lastName}
                  onChange={(e)=>setLastName(e.target.value)}></input>
                  {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
             {/* added using string javascript  className={'form-control ' + (errors.lastName ? 'is-invalid' : '')} */}
              </div>
              <div className='form-group mb-2'>
                <label className='form-label'>Email </label>
                <input type="email" placeholder='Enter Email' name="email" 
                className={`form-control ${errors.lastName ? 'is-invalid' : '' }`}
                 value={email} onChange={(e)=>setEmail(e.target.value)}></input>
                 {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
              </div>
              <button className='btn btn-success' onClick={handleSaveEmployee}>Submit</button>
            </form>
          </div>
        </div>
      </div>


    </div>
  )
}
