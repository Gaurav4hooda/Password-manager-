import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {
    const [form, setform] = useState({ password: "", username: "", url: "", id: "" })
    const [passwordArray, setPasswordArray] = useState([]);
    const ref = useRef()
    const passRef = useRef()
    const getPasswords = async () => {
        let passwords = await fetch("http://127.0.0.1:3000/")
        let response = await passwords.json()
        setPasswordArray(response)
    }
    useEffect(() => {
        getPasswords()
    }, [])

    async function savePassword() {
        if (form.url.length > 3 && form.username.length > 3 && form.password.length > 3) {
            
            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }]);
            let res = await fetch("http://127.0.0.1:3000/", {
                method: "POST", headers: {
                    "Content-Type": "application/json"
                }, body: JSON.stringify({ ...form, id: uuidv4() })
            })
            //localStorage.setItem("passwords", JSON.stringify([...passwordArray,{...form,id:uuidv4()}]));
            setform({ password: "", username: "", url: "", id: "" })
        }
        else {
            toast("Password not saved")
        }
    }
    const copytext = (text) => {
        console.log(text)
        toast.success('🦄 Copied to clipboard!', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
        navigator.clipboard.writeText(text)
    }
    const valueChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    const editPassword = (id) => {
        setform(passwordArray.filter(i => i.id === id)[0])
        setPasswordArray(passwordArray.filter(item => item.id != id))
        deletePassword(id)
    }
    const deletePassword = async(i) => {
        setPasswordArray(passwordArray.filter(item => item.id != i))
        let res = await fetch("http://127.0.0.1:3000/", {
                method: "DELETE", headers: {
                    "Content-Type": "application/json"
                }, body: JSON.stringify({ id:i })
            })
        //localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id != id)))
    }
    const showPassword = () => {
        if (ref.current.src.includes("/icons/eyecross.png")) {
            ref.current.src = "/icons/eye.png"
            passRef.current.type = "text"

        }
        else {
            ref.current.src = "/icons/eyecross.png"
            passRef.current.type = "password"

        }
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover={false}
                theme="light"
            />

            <div className="container p-2 mx-auto md:max-w-5xl md:bg-slate-200 md:p-8">
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-700'>&lt;</span>
                    Pass
                    <span className='text-green-700'>OP&gt;</span>
                </h1>
                <p className='text-green-700 text-xl text-center'>Your Own Password Manager</p>
                <div className=' flex flex-col p-4 text-black gap-2 md:gap-8 items-center'>
                    <input name='url' onChange={valueChange} value={form.url} placeholder='Enter website URL' className='outline-none rounded-full border border-green-500 px-4 py-1 w-full' type="text" />
                    <div className="input flex flex-col md:flex-row w-full gap-2 md:gap-8 relative">
                        <input onChange={valueChange} name='username' value={form.username} placeholder='Enter Username' className='outline-none rounded-full border border-green-500 px-4 py-1 md:w-full' type="text" />
                        <div className='relative md:w-1/3'>
                            <input ref={passRef} onChange={valueChange} name='password' value={form.password} placeholder='Enter password' className='outline-none rounded-full border border-green-500 px-4 py-1 w-full' type="password" />
                            <span onClick={showPassword} className='z-1 absolute right-[3px] top-[4px] cursor-pointer'><img ref={ref} className='p-1' width={26} src="icons/eyecross.png" alt="" /></span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='w-fit gap-2 hover:bg-green-600 flex justify-center items-center bg-green-400 rounded-full px-4 py-1'><lord-icon
                        src="https://cdn.lordicon.com/tsrgicte.json"
                        trigger="hover"
                        stroke="bold"
                    >
                    </lord-icon>
                        Save
                    </button>

                </div>
                <div className="passwords ">
                    <h2 className='text-2xl py-2'>Your passwords</h2>
                    {passwordArray.length === 0 && <div className='text-2xl '>No passwords to show</div>}
                    {passwordArray.length != 0 && <table className='table-auto w-full rounded-md overflow-hidden'>
                        <thead className='bg-green-700'>
                            <tr>
                                <th>Site</th>
                                <th>Username</th>
                                <th>Password</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-200 '>
                            {passwordArray.map((item) => {
                                return <tr key={item.id} >
                                    <td className='w-1/2  border border-white'>
                                        <div className='flex items-center justify-between px-2'><a className='w-[70%] overflow-hidden' href={item.url} target='_blank'>{item.url}</a>
                                            <div className='hover:cursor-pointer' onClick={() => { copytext(item.url) }}><img className='w-4 h-4' src="/copy.png" alt="" /></div>
                                        </div>
                                    </td>
                                    <td className='w-1/3  border border-white'>
                                        <div className='flex items-center justify-between px-2'><span className='w-[70%] overflow-hidden'>{item.username}</span>
                                            <div className='hover:cursor-pointer' onClick={() => { copytext(item.username) }} ><img className='w-4 h-4' src="/copy.png" alt="" /></div>
                                        </div>
                                    </td>
                                    <td className='w-1/3 border border-white'>
                                        <div className='flex items-center justify-between px-2'><span className='w-[70%] overflow-hidden'>{"*".repeat(item.password.length)}</span>
                                            <div className='hover:cursor-pointer' onClick={() => { copytext(item.password) }}><img className='w-4 h-4' src="/copy.png" alt="" /></div>
                                        </div>
                                    </td>
                                    <td className='w-1/4 text-center border border-white'>
                                        <div className='flex md:gap-3 gap-2 justify-center items-center'>
                                            <span onClick={() => { editPassword(item.id) }} className='cursor-pointer '>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/exymduqj.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                            <span onClick={() => { deletePassword(item.id) }} className='cursor-pointer'>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/jzinekkv.json"
                                                    trigger="morph"
                                                    state="morph-trash-in"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            })}

                        </tbody>
                    </table>}
                </div>
            </div>

        </>
    )
}

export default Manager