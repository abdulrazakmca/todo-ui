import axios from 'axios';
const baseUrl = "http://localhost:8080/api/ems";
const createEmployeeUrl = `${baseUrl}/create`;

export const getEmployee = (employeeId) => axios.get(`${baseUrl}/${employeeId}`);
export const AddEmployeeService = (employee) => axios.post(createEmployeeUrl, employee);
export const deleteEmployeeService=(employeeId) => axios.delete(`${baseUrl}/${employeeId}`);

const EmployeeService = () => axios.get(`${baseUrl}/all`);

export const UpdateEmployeeService =(employeeId,employeeObj) => axios.put(`${baseUrl}/${employeeId}`,employeeObj)
export default EmployeeService;

// export default EmployeeService
// export { AddEmployeeService, getEmployee }



// export default function EmployeeService() {
//     axios.get(baseUrl+"/all").then((response)=>{      
//         console.log(response.data);  
//     }).catch((error)=>{

//         console.log(error);
//     });

//   return (
//     <div>
      
//     </div>
//   )
// }
