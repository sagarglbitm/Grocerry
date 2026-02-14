import React, { createContext, useState } from 'react'
import { food_items } from '../Food';

// eslint-disable-next-line react-refresh/only-export-components
export const dataContext=createContext();


const UserContext = ({children}) => {
    let[cate,setCate] =useState(food_items)
    let[input,setInput]=useState('')
    let [showCart,setShowCart]=useState(false)

let data ={
input,setInput
,cate,setCate, showCart,setShowCart
}
  return (
    <div>
        <dataContext.Provider value={data}>
{children}
        </dataContext.Provider>
      
    </div>
  )
}

export default UserContext
