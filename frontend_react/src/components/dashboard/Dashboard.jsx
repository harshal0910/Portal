import React,{useEffect} from 'react'
import axiosInstance from  '../../axiosinstance'

const Dashboard = () => {
  useEffect(()=>{
    const fecthProtectedData = async () =>{

      try{
        const response = await axiosInstance.get('/protected-view/')
        }
      catch(error){
        
      }
    }
    fecthProtectedData()
  },[])
  return (
    <div className='text-light'>Dashboard</div>
  )
}

export default Dashboard