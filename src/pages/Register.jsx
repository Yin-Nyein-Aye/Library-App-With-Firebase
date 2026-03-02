import { useState } from 'react'
import useSignup from '../hooks/useSignup'
import { useNavigate } from 'react-router';

export default function Register() {
    let [email,setEmail] = useState('');
    let [password,setPassword] = useState('');
    let [name,setName] = useState('');
    let {error,loading,signUp} = useSignup();
    let navigate = useNavigate();

    let signupUser = async (e) => {
        e.preventDefault();
        let user = await signUp(name,email,password)
        if(user) {
            navigate('/home');
        }
    }

    return (
        <div className="w-full max-w-lg mx-auto mt-15">
            <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4" onSubmit={signupUser}>
                <h1 className='text-2xl font-bold text-indigo-600 mb-10 text-center'>Register Form</h1>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2"htmlFor="email">
                        Email
                    </label>
                    <input onChange={e => setEmail(e.target.value)} className="shadow appearance-none rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="Email" />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2"htmlFor="password">
                        Password
                    </label>
                    <input onChange={e => setPassword(e.target.value)} className="shadow appearance-none rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="******************" />
                </div>
                {error && <p className='text-red-500 text-xs italic'>{error}</p>}
                <div className="flex items-center justify-center my-5">
                    <button className="bg-indigo-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline flex justify-between" type="submit">
                        {loading && <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>}
                        Register
                    </button>
                </div>
                <a className="block text-center align-baseline font-bold text-sm text-indigo-600 hover:text-blue-800" href="#">
                    Forgot Password?
                </a>
            </form>
            <p className="text-center text-gray-500 text-xs">
                &copy;2020 Acme Corp. All rights reserved.
            </p>
        </div>
    )
}
