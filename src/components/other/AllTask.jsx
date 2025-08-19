import React, { useContext } from 'react'
import { AuthContext, } from '../../context/AuthProvider'

const AllTask = () => {
  const [userData,setUserData]=useContext(AuthContext)
  
  console.log(userData.employees)
  return (

    
    <div className='bg-[#1c1c1c] p-5  rounded  h-48'>
      <div className='bg-red-400 py-2 px-4 mb-2 flex justify-between'>
            <h2 className='w-1/5'>Employee Name</h2>
            <h3 className='w-1/5'>New Task</h3>
            <h5 className='w-1/5 '>Active Task</h5>
            <h5 className='w-1/5 '>Completed</h5>
            <h5 className='w-1/5 '>Failed</h5>
        </div>
      <div className='h-[80%] overflow-auto'>
        {userData.employees.map(function(elem,idx){
        return <div key={idx} className='border-emerald-100  border-2 py-2 px-4 mb-2 flex justify-between'>
            <h2 className='w-1/5 text-amber-300'>{elem.firstname}</h2>
            <h3 className='w-1/5 text-blue-600'>{elem.taskSummary.active}</h3>
            <h5 className='w-1/5 text-yellow-600'>{elem.taskSummary.newTask}</h5>
            <h5 className='w-1/5 text-green-600'>{elem.taskSummary.completed}</h5>
            <h5 className='w-1/5 text-red-600'>{elem.taskSummary.failed}</h5>
        </div>
      })}
      </div>
        
    </div>
    
  )
}

export default AllTask