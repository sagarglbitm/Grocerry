import React from 'react'
import image1 from '../assets/image1.avif'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveSlice } from '../redux/cartSlice';
const Card2 = ({name,id,price,image,qty}) => {
 let dispatch=useDispatch()

  return (
    <div className='w-full h-[120px]  shadow-lg  flex justify-between p-2'>
      <div className='w-[60%] flex gap-5 h-full '>
        <div className='w-[60%] rounded-lg h-full overflow-hidden '>
            <img className='object-cover' src={image}/>
        </div>
        <div className=' w-[40%] h-full flex flex-col gap-5'>
            <div className='text-lg text-gray-600 font-semibold'> {name}</div>
            <div className='w-[110px]  h-[50px] bg-slate-400 flex  shadow-lg font-semibold border-2 text-xl border-green-400 overflow-hidden rounded-lg'>
                <button className='w-[30%] text-green-400 h-full bg-white flex items-center justify-center hover:bg-gray-200' onClick={()=>qty>1?dispatch(DecrementQty(id)):1}>-</button> 
                <span className='w-[40%] text-green-400 h-full bg-slate-200 flex items-center justify-center'>{qty}</span>
                <button className='w-[30%] text-green-400 h-full bg-white flex items-center justify-center hover:bg-gray-200' onClick={()=>dispatch(IncrementQty(id))}>+</button>
            </div>
        </div>


      </div>

      <div className=' flex flex-col justify-start item-end gap-5'> 
        <span className='text-xl text-green-400 font-semibold'>{price}</span>

        <RiDeleteBin6Line  className=' w-[30px] h-[30px] text-xl text-red-400 cursor-pointer ' onClick={()=>dispatch(RemoveSlice(id))}/>

      </div>
    </div>
  )
}

export default Card2
