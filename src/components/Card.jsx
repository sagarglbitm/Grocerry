import React from 'react'
import image1 from '../assets/image1.avif'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import {useDispatch} from 'react-redux'
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';


const Card = ({name,image,id,price,type}) => {
let dispatch=useDispatch()


  return (
    <div className='w-[300px] h-[400px] rounded-lg p-3 flex flex-col gap-3 bg-white shadow-lg hover:border-2 border-green-300 '>
      <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
        <img src={image} alt='' className='object-cover'/>
      </div>
      <div className='text-2xl font-semibold'>
        {name}
      </div>
      <div className='w-full flex justify-between items-center'>
        <div className='text-lg font-bold text-green-500'>{price} </div>
       <div className=' flex justify-center items-center text-lg gap-2 font-semibold text-green-500'>{type ==='veg'? <LuLeafyGreen />: <GiChickenOven />} <span>{type}</span></div> 
      </div>
      <button className='w-full p-3 rounded-lg text-lg text-white bg-green-500 hover:bg-green-400 transition-all cursor-pointer' onClick={()=>{dispatch(AddItem({id:id , name:name,price:price,qty:1 , image:image})); toast.success("Item Added")}}>Add to Dish </button>
      
    </div>
  )
}

export default Card
