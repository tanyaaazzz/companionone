import { AuthContext } from '../../context/AuthProvider'
import React,{ useState , useContext} from 'react'
import NewTask from '../TaskList/NewTask'

const CreateTask = () => {
  const [userData,setuserData]=useContext(AuthContext)
  const [title, setTaskTitle] = useState('')
  const [description, setTaskDescription] = useState('')
  const [date, setTaskDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')
  const [Task, setTask] = useState([])
  const [newTask, setnewTask] = useState({})

  
  const submitHandler = (e) => {
    e.preventDefault()

    const newTask = {
      title,
      description,
      date,
      category,
      
      active: false,
      newTask: true,
      failed: false,
      completed: false
    }
    

    setnewTask([...Task, newTask])  
    
    

    userData.employees.forEach(function(elem) {
  if (assignTo == elem.firstname) {
    elem.tasks.push(newTask)
    elem.taskSummary.newTask = elem.taskSummary.newTask + 1
  }
})

    setuserData({ ...userData })

    
    setTaskTitle('')
    setCategory('')
    setAssignTo('')
    setTaskDate('')
    setTaskDescription('')
  }

  return (
    <div className='p-10'>
      <div className='mt-10 bg--900 p-6 rounded-lg shadow-lg'>
        <form onSubmit={submitHandler} className='grid grid-cols-2 gap-6'>
          <div>
            <h3 className='font-medium mb-2 text-white'>Task Title</h3>
            <input 
              value={title}
              onChange={(e)=> setTaskTitle(e.target.value)}
              type='text' 
              placeholder='Make a UI Design.' 
              className='w-full border rounded px-3 py-2 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
          </div>

          <div>
            <h3 className='font-medium mb-2 text-white'>Description</h3>
            <textarea 
              value={description}
              onChange={(e)=> setTaskDescription(e.target.value)}
              placeholder='Add task details...' 
              className='w-full border rounded px-3 py-2 h-24 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
            ></textarea>
          </div>

          <div>
            <h3 className='font-medium mb-2 text-white'>Date</h3>
            <input 
              value={date}
              onChange={(e)=> setTaskDate(e.target.value)}
              type='date' 
              className='w-full border rounded px-3 py-2 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
          </div>

          <div>
            <h3 className='font-medium mb-2 text-white'>Assign To</h3>
            <input 
              value={assignTo}
              onChange={(e)=> setAssignTo(e.target.value)}
              type="text" 
              placeholder='Employee Name' 
              className='w-full border rounded px-3 py-2 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
          </div>

          <div>
            <h3 className='font-medium mb-2 text-white'>Category</h3>
            <input 
              value={category}
              onChange={(e)=> setCategory(e.target.value)}
              type="text" 
              placeholder='Design, Dev etc' 
              className='w-full border rounded px-3 py-2 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
          </div>

          <div className='col-span-2'>
            <button 
              type="submit" 
              className='bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition w-full'
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTask
