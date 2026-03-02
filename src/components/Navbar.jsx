import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import useTheme from '../hooks/useTheme'
import darkMode from '../assets/dark.svg'
import lightMode from '../assets/light.svg'
import useSignOut from '../hooks/useSignOut'
import { AuthContext } from '../contexts/authContext'
import ChatUI from './ChatUI.jsx'


export default function Navbar() {
    let [search,setSearch] = useState('');
    let navigate = useNavigate();
    let searchHandle = () => {
        navigate('/home?search=' + search);
    }

    let {logOut} = useSignOut();
    let userSignOut =  async() => {
        await logOut();
        navigate('/login');
    }

    let {isDark,changeTheme} = useTheme();
    let {user} = useContext(AuthContext);
   
    return (
        <nav className={`border-b border-b-fuchsia-100 ${isDark? 'border-b border-b-indigo-600' : ''}`}>
            <ul className='flex justify-between items-center p-3 max-w-6xl mx-auto'>
                <li className='flex items-center gap-3'>
                    <input value={search} type="text" placeholder='Search ...' className='outline-none px-2 py-1 rounded-lg bg-white' onChange={e=>setSearch(e.target.value)}/>
                    <button type='button' onClick={searchHandle} className='text-white bg-indigo-600 px-1 py-1 rounded-2xl flex items-center hover:bg-indigo-700'>
                        {/* <span className='hidden md:block'>Search</span> */}
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 m-2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                        </svg>
                    </button>                    
                </li>
                <Link to='/home' className='flex items-center gap-3 md:-ml-30'>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
                    </svg>
                    <span className='text-2xl font-bold text-indigo-600 hidden md:block hover:text-indigo-700'>Book Store</span>
                </Link>
                <li className='flex gap-3'>
                    <Link to='/create' className='text-white bg-indigo-600 px-3 rounded-2xl flex items-center justify-center hover:bg-indigo-700'>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="md:size-5 size-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                        <span className='hidden lg:block'>Create Book </span>
                    </Link>
                    <div className='w-11'>
                        <img src="https://img.freepik.com/premium-photo/cartoon-girl-with-long-black-hair-wearing-blue-dress-sneakers_1034043-113815.jpg?semt=ais_user_personalization&w=740&q=80" alt="" className='w-full rounded-full'/>
                    </div>
                    <div className='flex justify-center cursor-pointer'>
                        {!isDark && <img src={darkMode} alt="" className='transition duration-500 hover:scale-110 hover:brightness-125' onClick={()=>changeTheme('dark')} />}
                        {isDark && <img src={lightMode} alt="" className='transition duration-500 hover:scale-110 hover:brightness-125' onClick={()=>changeTheme('light')} />}
                    </div>
                    <div className='flex justify-center items-center cursor-pointer space-x-3'>
                        {!user && 
                            <>
                                <Link to='/register' className={`border border-indigo-600 text-sm rounded-lg p-1 hover:bg-indigo-600 hover:text-white ${isDark ? 'text-white' : ''}`}>Register</Link>
                                <Link to='/login' className={`border border-indigo-600 text-sm rounded-lg p-1 hover:bg-indigo-600 hover:text-white ${isDark ? 'text-white' : ''}`}>Login</Link>
                            </>
                        }
                       {!!user && <button onClick={userSignOut} className={`border border-indigo-600 text-sm rounded-lg p-1 hover:bg-indigo-600 hover:text-white ${isDark ? 'text-white' : ''}`}>Logout</button>}
                    </div>
                    {/* <ChatUI /> */}
                </li>
            </ul>
        </nav>
    )
}
