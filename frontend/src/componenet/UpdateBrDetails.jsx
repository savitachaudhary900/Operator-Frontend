import React from 'react';
import fac from '../assets/fac.jpg';
import axios from 'axios';
import { useEffect, useState } from "react";



function UpdateBrDetails() {

    const [selects, setSelects] = useState();

    const [myData, setMyData] = useState([]);

    useEffect(() => {
        axios.get("http://192.168.171.1:5173/getUsers")
            .then((res) => setMyData(res.data.data))
    }, [])
    const diffToast = () => {
        alert("Submit Now")
    }


    return (
        <div className='bg-sky-950  h-screen w-screen p-6 m-6 '>
            <div className=' flex justify-between '>
                <p className='text-yellow-500 text-5xl font-bold m-12'>Update BreaKdown Details</p>
                <img src={fac} alt="" className='w-56 shadow-3xl  m-10' />
            </div>

            <div className='border border-dashed  m-28 ml-2 pr-10 rounded-3xl flex justify-between  p-14'>


                <ul className='text-3xl font-semibold text-white   p-10 '>
                    <li className='mt-2'>Production<p>Date</p></li><br />
                    <li className='mt-2'>Shift</li><br />
                    <li className='mt-2'>Machine Id</li><br />
                    <li className='mt-2'>Downtime<p>Start</p></li><br />
                    <li className='mt-2'>Downtime End</li><br />
                    <li className='mt-2'>Total <p> DownTime</p></li><br />

                </ul>

                <ul className='text-3xl font-semibold text-white p-6'>


                    <p className='mt-2'>{myData[0]?.productiondate}</p><br /><br />
                    <p className='mt-2'>{myData[0]?.shift_id}</p><br />
                    <p className='mt-2'>{myData[0]?.machine_id}</p><br />
                    <div className=''>
                        <p span className="bordre-1 mt-2  bg-white flex ">
                            <svg className="h- w-14 p-1.5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">  <circle cx="12" cy="12" r="10" />  <polyline points="12 6 12 12 16 14" /></svg>

                            <button className="relative flex  justify-center   items-center py-1.5 bg-black border w-full text-gray-600 rounded  focus:ring ring-slate-500">
                                <p className="px-4 font-bold">{myData[0]?.
                                    downtime_start}</p></button>


                        </p>
                    </div><br /><br />

                    <p span className="bordre-1   bg-white flex ">
                        <svg className="h- w-14 p-1.5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">  <circle cx="12" cy="12" r="10" />  <polyline points="12 6 12 12 16 14" /></svg>

                        <button className="relative flex w-full py-1.5 justify-center items-center bg-black border text-gray-600 rounded  focus:ring ring-slate-500">
                            <p className="px-4 font-bold">{myData[0]?.downtime_end}</p></button>


                    </p>
                    <br></br><br />
                    <p span className="bordre-1   bg-white  flex ">
                        <svg className="h- w-14 p-1.5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">  <circle cx="12" cy="12" r="10" />  <polyline points="12 6 12 12 16 14" /></svg>

                        <button className="relative w-full py-1.5 flex justify-center items-center bg-black border text-gray-600 rounded  focus:ring ring-slate-500">
                            <p className="px-4 font-bold">{myData[0]?.total_downtime}</p></button>


                    </p>
                </ul>

                <ul className='text-3xl font-semibold text-white p-6'><br />
                    <li>DownTime Reson<p>Category</p></li><br />
                    <li className='mt-5'>DownTime Type</li><br />
                    <li className='mt-5'>DownTime Sub-type</li><br />
                    <li className='mt-5'>Description</li><br />
                    <li className='mt-5'>Updeted-By</li><br />
                    <li className='mt-5'>UPdated-On</li></ul><br />
                <div className='text-2xl font-semibold'>
                    <br />
                    <div>
                        <h1>{selects}</h1>
                        <select className=' py-2 p-8 bg-slate-300' value={selects} onChange={e => setSelects(e.target.value)}>

                            <option>Select Reson Category</option>
                            <option>new batch Details</option>
                            <option>Running Batch</option>

                        </select>
                    </div>
                    {/* <div className="">
                        <br />
                        <button className="relative flex justify-center items-center bg-yellow-950 border text-white-600 rounded  focus:ring ring-slate-500">
                            <p className="px-8 py-2 font-semibold  text-white">Select Reson Category</p>
                            <span className="bordre-1  bg-black">
                                <svg className="h-12 w-12 text-white" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="6 9 12 15 18 9" /></svg>
                            </span>
                        </button>
                    </div> */}
                    <br /><br />


                    <div className=''>
                        <select className='py-2 p-8 bg-slate-300' value={selects} onChange={e => setSelects(e.target.value)}>
                            <option>Select Downtime Type</option>
                            <option>Planned Downtime</option>
                            <option>Unplanned Downtime</option>
                            <option>Setup Downtime</option>

                        </select>

                    </div>
                    {/* <div>

                        <button className="relative flex justify-center items-center bg-yellow-950 border text-white-600 rounded  focus:ring ring-slate-500">
                            <p className="px-8 py-2 font-semibold text-white">Select Downtime Type</p>
                            <span className="bordre-1  bg-black">
                                <svg className="h-12 w-12 text-white" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="6 9 12 15 18 9" /></svg>
                            </span>

                        </button>
                    </div> */}
                    <br /><br />

                    <div>
                        <select className='bg-slate-300 py-2 p-2' value={selects} onChange={e => setSelects(e.target.value)}>
                            <option>Select Downtime Sub-Type</option>
                            <option>Mechanical Downtime</option>
                            <option>Electrical Downtime</option>
                            <option>Software Downtime</option>
                            <option>Tooling Downtime</option>
                            <option>Material Downtime</option>
                            <option>Operator Downtime</option>

                        </select>
                    </div>
                    {/* <div className=''>
                        <button className="relative flex justify-center items-center bg-yellow-950 border text-white rounded  focus:ring ring-slate-500 ">
                            <p className="px-3 py-2 font-semibold">Select Downtime Sub-Type</p>
                            <span className="bordre-1   bg-black">
                                <svg className="h-12 w-12 text-white" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="6 9 12 15 18 9" /></svg>
                            </span>

                        </button>
                    </div> */}
                    <br /><br/>
                    <div>
                        <ul>
                            <input placeholder='' className="bg-black text-white py-4  border px-6" />
                        </ul>
                        <br /><br />
                        <p className=" text-black py-2  bg-slate-300  text-2xl border font-semibold  p-8 ">{myData[0]?.superVisor_id}</p>
                        <br /><br/>
                        <p span className="bordre-1   bg-white flex  w-fit">
                            <svg className="h- p-2 w-12 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">  <circle cx="12" cy="12" r="10" />  <polyline points="12 6 12 12 16 14" /></svg>

                            <button className="relative flex justify-center items-center bg-black border text-gray-600 rounded   focus:ring ring-slate-500">
                                <p className="px-32 py-2 font-bold    ">{myData[0]?.downtime_end}</p></button>


                        </p>
                        <br /><br /><br /><br />
                        <p>
                            <button   onClick={diffToast} className="relative flex justify-center items-center bg-yellow-500 border text-gray-600 rounded  focus:ring ring-slate-500">
                                <p className="px-8 py-3 shadow-2xl text-2xl font-bold">Submit Now</p>
                                <span className="bordre-1 ">
                                    <svg className="h-8 w-8 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>

                                </span>

                            </button>

                        </p>
                    </div>

                </div>



            </div>


        </div>

    )
}

export default UpdateBrDetails
