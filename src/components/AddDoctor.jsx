import React,{useState} from 'react'
import axios from 'axios'

function AddDoctor() {
    const [name,setName]=useState("")
    const [gender,setGender]=useState("")
    const [specialization,setSpecialization]=useState("")
    const [salary,setSalary]=useState("")
    const [age,setAge]=useState("")
    function handleSubmit(){
      let newDoctor={
        name,gender,age,specialization,salary
      }
      console.log("New Doctor",newDoctor)
      axios.post("https://doc-back1.onrnender.com/doctors",newDoctor)
          .then((res)=>{
            console.log("Response from backend:",res)
          })

        console.log(name,gender,specialization,salary,age)
        setGender("")
        setName("")
        setSpecialization("")
        setAge("")
        setSalary("")
    }
  return (
    <div className='container'>
        <input
           type="text"
           value={name}
           placeholder='Enter doctor name'
           onChange={(e) => setName(e.target.value)}/> <br/>
           <input 
           type="text"
           value={gender}
           placeholder="Enter doctor's gender"
           onChange={(e) => setGender(e.target.value)}/> <br/>
           <input 
           type="text"
           value={specialization}
           placeholder="Enter doctor'sspecialization"
           onChange={(e) => setSpecialization(e.target.value)}/> <br/>
           <input 
           type="text"
           value={salary}
           placeholder="Enter salary"
           onChange={(e) => setSalary(e.target.value)}/> <br/>
           <input 
           type="text"
           value={age}
           placeholder="Enter doctor's age"
           onChange={(e) => setAge(e.target.value)}/> <br/>
           <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}
export default AddDoctor