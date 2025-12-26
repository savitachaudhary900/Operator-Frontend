import React, { useState } from 'react'
import { FaPeopleRoof } from "react-icons/fa6";
import image from '../assets/image.png'
import { useEffect } from "react";
import axios from 'axios';


function NewBatch() {

    const [selects, setSelects] = useState();

    const [myData, setMyData] = useState([]);

    useEffect(() => {
        axios.get("http://192.168.171.1:5173/getUsers")
            .then((res) => setMyData(res.data.data))
    }, [])

    const diffToast = () => {
        alert("saved")
    }

    return (

        <div className='w-screen  h-screen p-6  bg-cyan-950'>
            <div className=''>
                <nav className='bg-slate-300 justify-between flex shadow-2xl  py-3'>
                    <button className='bg-black px-10 py-3 rounded-xl text-white font-bold text-xl m-3'>Home</button>
                    <button className='bg-black px-10 rounded-xl  text-white font-bold text-xl m-3'>Back</button>
                </nav>
            </div>
            <div className='flex '>
                <ul className='text-white  font-bold mx-3 px-3   mt-6' >
                    <FaPeopleRoof className='text-9xl border m-8 p-2' />
                </ul>
                <div className='mt-12'>

                    <p className=' text-xl  mt-9 bg-blue-400 w-fit  px-6 py-2 my-24  font-bold  '> New Batch Details</p>
                </div>

            </div>

            <div className='flex'>

                <div className=' flex p-20 m-28 gap-x-36 border border-dashed rounded-2xl  '>
                    <div className='font-semibold text-white text-2xl   '>

                        <p>Batch ID:</p>
                        <br /> <br />
                        <p>Machine ID:</p><br /> <br />
                        <p>OPerator ID:</p><br /> <br />
                        <p>Shift:</p><br /> <br />
                        <p>Batch Start Date:</p><br /> <br />
                        <p>Batch Start Time:</p><br /> <br />

                    </div>
                    <div className='font-semibold text-white text-2xl'>
                        <p>{myData[0]?.batch_id}</p><br /> <br />
                        <p>{myData[1]?.machine_id}</p><br /> <br />
                        <p>{myData[0]?.operator_id}</p><br /> <br />
                        <p>{myData[0]?.shift_id}</p><br /> <br />
                        <p>{myData[0]?. batch_start_date}</p><br /> <br />
                        <p>{myData[0]?. downtime_start  }</p><br /> <br />
                    </div>
                    <div className='font-semibold text-white text-2xl'>
                        <p> Customer Name</p><br /> <br />
                        <p>Part ID</p><br /> <br />
                        <p>Program ID</p><br /> <br />
                        <p>Batch Type</p><br /> <br />
                        <p>OLD Batch NO</p><br /> <br />
                        <p>Target Production </p><br /> <br />

                        {/* {
            users.map(user => {
        
                <tr>
                    <td>{user.machine_id}</td>
                    <td> {user.end_customer_name}</td>
                    <td>{user.batch_type}</td>
                </tr>


            })
        } */}
                    </div>

                    <div className='text-3xl'>
                        <div className=''>
                            {/* <h1>{selects}</h1> */}
                            <select className='px-12 py-1.5 border bg-slate-500 text-white font-semibold' value={selects} onChange={e => setSelects(e.target.value)}>
                                <option>select Customer</option>
                                <option>{myData[0]?.end_customer_name}</option>
                                {/* <option>naresh chaudhary</option>
                                <option>harshal gothi</option>
                                <option>prem modi</option>
                                <option></option> */}
                            </select></div>
                        {/* <button className="relative flex justify-center items-center bg-slate-600 border text-white rounded  focus:ring ring-slate-500 ">
                            <p className="px-8 py-2 font-bold">Select Customer</p>
                            <span className="bordre-1  bg-black">
                                <svg className="h-12 w-12 text-white" width="24" height="24" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="6 9 12 15 18 9" /></svg>
                            </span>

                        </button><br /> */}
                        <br />
                        <div className=''>
                            <p className='bg-slate-500 px-9 py-1.5 border text-white font-semibold'>{myData[0]?.part_id}</p>
                            {/* <input placeholder='' className='bg-black py-2 text-white  border'></input> */}
                        </div><br />
                        <div>
                            <p className='bg-slate-500 border px-10 py-1.5 text-white font-semibold'>{myData[0]?.program_id}</p>
                            {/* <input placeholder='' className='bg-black text-white py-2 border'></input> */}
                        </div><br />

                        <div>
                            <select className='bg-slate-500 text-white font-semibold px-10 py-1.5 border'>
                                <option>batch type</option>
                                <option>new batch details</option>
                            </select>
                        </div>
                        {/* <button className="relative flex justify-center items-center bg-slate-600 border text-white rounded  focus:ring ring-slate-500 ">
                            <p className="px-20  text-2xl py-1 font-bold">Batch Type</p>
                            <span className="bordre-1  bg-black">
                                <svg className="h-12 w-12 text-white" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="6 9 12 15 18 9" /></svg>
                            </span>

                        </button>
                         */}
                        <br />
                        <div>
                            <input placeholder='' className='bg-black py-2 text-white border'></input>
                        </div><br />



                        <div>
                            <p className='bg-slate-500 text-white font-semibold px-10 py-1.5 border'>{myData[0]?.target_production}</p>
                            {/* <input placeholder='' className=' text-white bg-black py-2 border'></input> */}
                        </div><br /> <br /> <br /> <br />
                        <button onClick={diffToast} className='bg-green-600 shadow-black px-20 py-2 text-2xl border-black border  font-bold'>Save</button>
                    </div>




                </div>
                <div className='m-64'>

                    <img src={image} alt="" className=' w-[600px]' />
                </div>
            </div>
        </div>





    )
}

export default NewBatch
