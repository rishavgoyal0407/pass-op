"use client"
import React, { useEffect, useRef, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])
    useEffect(() => {

        let passwords = localStorage.getItem("passwords");
        
        if (passwords) {
            setpasswordArray(JSON.parse(passwords))
        }

    }, [])

    const showPassword = () => {
        passwordRef.current.type = "password"
        if (ref.current.src === "https://icons.veryicon.com/png/o/miscellaneous/simple-linetype-icon/eye-43.png") {
            ref.current.src = "https://toppng.com/uploads/preview/crossed-eye-icon-11550225630lc1hsoggeb.png";
            passwordRef.current.type = "text"
        } else {
            ref.current.src = "https://icons.veryicon.com/png/o/miscellaneous/simple-linetype-icon/eye-43.png";
            passwordRef.current.type = "password"
        }
    }
    const savePassword = () => {
        if (!form.site || !form.username || !form.password) {
            alert("Please fill in all fields before saving.");
            return;
        }

        const newEntry = { ...form, id: uuidv4() };
        setpasswordArray([...passwordArray, newEntry]);
        localStorage.setItem("passwords", JSON.stringify([...passwordArray, newEntry]));
        setform({ site: "", username: "", password: "" });
    };


    const deletePassword = (id) => {

        const confirmSave = window.confirm("Are you sure you want to Delete Info.");

        if (!confirmSave) {
            return
        } else {
            setpasswordArray(passwordArray.filter(item => item.id != id));
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id != id)))

        }

    }

    const editPassword = (id) => {

        const confirmSave = window.confirm("Are you sure you want to Edit Info.");
        if (!confirmSave) {
            return
        } else {
            setform(passwordArray.filter(item => item.id === id)[0]);
            setpasswordArray(passwordArray.filter(item => item.id != id));
        }


    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }



    return (
        <>

            <div className="container flex flex-col justify-center items-center mx-auto w-full text-black bg-green-50 ">
                <ToastContainer
                    position="top-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick={false}
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                    transition="Bounce"
                />
                <h1 className='font-bold text-center text-green-700 py-2 text-xl'>pass/OP</h1>
                <p className='font-semibold text-center '>Your own Password Manager</p>
                <div className="flex flex-col p-3 w-full">
                    <input value={form.site} onChange={handleChange} className='bg-white p-1 border border-sky-700  px-3 rounded-full' type="text" name='site' placeholder='Enter information -' />
                    <div className="flex mt-2 w-full gap-3 ">
                        <input onChange={handleChange} value={form.username} className='bg-white  border border-sky-700 p-1 w-2/3  px-3 rounded-full' type="text" name='username' placeholder='Enter username -' />
                        <div className=' flex items-center justify-center gap-2 '>
                            <input onChange={handleChange} value={form.password} className='bg-white  border border-sky-700 p-1 w-5/6  px-3 rounded-full' ref={passwordRef} type="password" name='password' placeholder='Enter password -' />
                            <span onClick={showPassword}><img ref={ref} className='h-5 cursor-pointer' src="https://icons.veryicon.com/png/o/miscellaneous/simple-linetype-icon/eye-43.png " alt="" /></span></div>
                    </div>
                </div>
                <button onClick={savePassword} className='flex bg-green-400 border border-green-800 m-2 cursor-pointer p-1 px-3 rounded-full text-lg font-semibold justify-center items-center gap-1 '>
                    <script src="https://cdn.lordicon.com/lordicon.js"></script>
                    <lord-icon
                        src="https://cdn.lordicon.com/efxgwrkc.json"
                        trigger="hover"
                    >
                    </lord-icon>
                    <div>Save</div></button>
                <div className="passwords p-2 w-full">
                    <h2 className='text-green-900 px-2 py-2 text-xl font-bold'>Your passwords</h2>
                    {passwordArray.length === 0 && <div className='text-sky-900 text-sd font-bold px-2'>No passwords available</div>}
                    {passwordArray.length != 0 && <div className="box bg-green-100 overflow-x-auto  ">
                        <table class="overflow-hidden w-full rounded-sm">
                            <thead className='border-2 border-black'>
                                <tr className='bg-sky-900 overflow-auto  text-yellow-400'>
                                    <th className='p-1 px-3 border-2 border-black'>Information</th>
                                    <th className='border-2 border-black' >Usernames</th>
                                    <th className='border-2 border-black' >Passwords</th>
                                    <th className='border-2 p-1 px-2 border-black'>Edit</th>
                                    <th className='bg-red-700 p-1 px-2 text-white'>Clear</th>
                                </tr>
                            </thead>
                            <tbody>
                                {passwordArray.map((item) => {
                                    return <tr className='overflow-auto'>
                                        <td className='text-center border-2 border-green-800 py-1 px-2'>{item.site}</td>
                                        <td className='text-center border-2 border-green-800 py-1 px-2'>{item.username}</td>
                                        <td className='text-center border-2 border-green-800 py-1  px-2'>{item.password}</td>
                                        <td className='border-2 border-green-800 ' ><span onClick={() => { editPassword(item.id) }} className='flex justify-center items-center p-2'><img className='h-7 cursor-pointer ' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU3XTCsTq1ZnJ4DCR4BPUNzF-_UPqQuwqX7A&s" alt="" /></span></td>
                                        <td className='border-2 border-green-800'><span onClick={() => { deletePassword(item.id) }} className='flex   justify-center items-center p-2'><img className='h-7 cursor-pointer ' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUnGQ0hFVLPjusTGBAm0Q3k7-XaTCm9mUYaw&s" alt="" /></span></td>
                                    </tr>
                                })}


                            </tbody>
                        </table>
                    </div>}

                </div>
            </div>
        </>
    )
}

export default Manager
