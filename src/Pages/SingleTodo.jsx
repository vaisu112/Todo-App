import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import {singleTodo} from '../Redux/todoSlice'
import { useParams } from 'react-router-dom'
function SingleTodo() {
    const dispath = useDispatch()
    const {} = useParams()

useEffect(()=>{
dispath(singleTodo())
},[]);

  return (
    <div>SingleTodo</div>
  )
}

export default SingleTodo