import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { RiShoppingBag3Line } from "react-icons/ri";
import { dataContext } from '../context/UserContext';
import { food_items } from '../Food';
import { useSelector } from 'react-redux';
const Nav = () => {
let item=useSelector(state=>state.cart)
console.log(item)
    let {input,setInput,cate,showCart,setShowCart, setCate}=useContext(dataContext)

    useEffect(()=>{
       let new_list= food_items.filter((item)=>item.food_name.toLowerCase().includes(input) || item.food_name.includes(input))
       setCate(new_list)
    },[input])

  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8'>
        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl'>
            <MdFastfood className='w-[30px] h-[30px] text-green-500' />
        </div>
        <form onSubmit={(e)=>e.preventDefault()} className='w-[45%] md:w-[70%]  h-[60px]  bg-white flex items-center px-5 gap-5 rounded-md shadow-xl'>
            <IoSearch  className='text-green-500 w-[20px] h-[20px] '/>
            <input className='w-[100%] outline-none text-[16px] md:text-[20px] text-black' type='text' placeholder='Search Items' onChange={(e)=>setInput(e.target.value)} />
        </form>
        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md relative shadow-xl cursor-pointer' onClick={()=>{setShowCart(true)}}>
            <span className='absolute top-0 right-2 text-green-500 text-[18px] font-bold'>{item.length}</span>
            <RiShoppingBag3Line  className='w-[30px] h-[30px] text-green-500' />
        </div>
    </div>
  )
}

export default Nav
