import React, { useContext, useState } from 'react'
import Nav from '../components/Nav'
import Categories from '../Categories'
import Card from '../components/Card'
import{food_items} from '../Food.js'
import { dataContext } from '../context/UserContext.jsx'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2.jsx'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
const Home = () => {
 
  let item= useSelector(state=>state.cart)

  let subTotal=item.reduce((total,item)=> total+item.qty *item.price,0)
   console.log(subTotal)

   let deliveryFee=20;
   let taxes=subTotal*0.5/100;
   let total=Math.floor(subTotal+deliveryFee+taxes)
  
 let {cate,setCate,input, showCart,setShowCart} =useContext(dataContext)
  const filter=(category)=>{
    if(category ==="All"){
      setCate(food_items)
    }
    else{
      let new_list= food_items.filter((item)=>(
        item.food_category=== category
      ))
      setCate(new_list)

    }

  }

  return (
    <div className=' bg-slate-200 w-full min-h-screen'>
      <Nav/>
      {!input?
      <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
        {Categories.map((item)=>(

            <div className='w-[140px] h-[140px] rounded-lg shadow-xl  bg-white flex flex-col items-start p-5 justify-start text-[20px] hover:bg-green-200 font-semibold cursor-pointer transition-all duration-200 text-gray-600  gap-5' onClick={()=>filter(item.name)}> {item.icon} {item.name}
            </div>
            
        ))}
      </div>:null}
      
      <div className='w-full pb-8 pt-8 flex flex-wrap gap-5 px-5 justify-center items-center'>
        {cate.length>1?
        cate.map((item)=>(
          <Card name={item.food_name} image={item.food_image}  price={item.price} type={item.food_type} id={item.id} />
        )):<div className='text-center text-2xl font-semibold pt-5 text-green-500'>No Dish Found</div>}
      </div>
     
     <div className={` w-full md:w-[40vw] p-6 h-[100%] fixed top-0 right-0 bg-white transition-all duration-500 shadow-xl flex flex-col items-center overflow-auto ${showCart?"translate-x-0":"translate-x-full"}`}>
      <header className='w-[100%] flex justify-between' >
        <span className='text-green-400 font-semibold text-[18px]'>Order Items</span>
        <RxCross2 className='w-[30px] h-[20px] cursor-pointer hover:text-gray-600 text-green-400 font-semibold text-[18px] ' onClick={()=>setShowCart(false)} />
      </header>
      {/* <Card2/> */}
      {item.length>0?
      <>
      <div className='width-full mt-9 flex flex-col gap-5'>
        {item.map((item)=>(
        <Card2  name={item.name} image={item.image} id={item.id} qty={item.qty}   price={item.price}/>
        ))}

      </div>

      <div className='w-full mt-7 border-t-2 border-b-2 border-gray-400 flex flex-col gap-4 p-8'>
      <div className=' text-lg text-gray-600 font-semibold flex w-full justify-between items-center'>
        <span>SubTotal</span>
        <span className='text-green-400 font-semibold text-lg'>Rs {subTotal}/-</span>
      </div>

      <div className=' text-lg text-gray-600 font-semibold flex w-full justify-between items-center'>
        <span>DeliveryFee</span>
        <span className='text-green-400 font-semibold text-lg'>Rs {deliveryFee}/-</span>
      </div>
      
      <div className=' text-lg text-gray-600 font-semibold flex w-full justify-between items-center'>
        <span>Taxes</span>
        <span className='text-green-400 font-semibold text-lg'>Rs {taxes}/-</span>
      </div>
      </div>
      
        <div className=' text-lg text-gray-600 font-semibold flex w-full p-9 justify-between items-center'>
        <span>Total</span>
        <span className='text-green-400 font-semibold text-2xl'>Rs {total}/-</span>
      </div>
      <button className=' w-[80%] p-3 rounded-lg text-lg text-white bg-green-500 hover:bg-green-400 transition-all cursor-pointer'onClick={()=>{toast.success("Order Placed")}}>Place Order</button>
      
</>:<div className='pt-5 text-center text-2xl font-semibold text-green-500 '>Empty Cart</div>}

     </div>

    </div>
  )
}

export default Home
