import bookImg from "../assets/book.jpg"
import { Link, useLocation } from 'react-router'
import useTheme from '../hooks/useTheme'
import trashIcon from '../assets/trash.svg'
import editIcon from '../assets/edit.svg'
import useFirestore from "../hooks/useFirestore"
import { useContext, useState } from "react"
import { AuthContext } from "../contexts/authContext"
import ChatUI from "./ChatUI"

export default function BookList() {
    let location = useLocation();
    let params = new URLSearchParams(location.search);
    let search = params.get('search');
    let {user} = useContext(AuthContext);

    let {getCollection,deleteDocument} = useFirestore();   
    let {error,data : books,loading} = getCollection('books',['uid','==',user.uid]);   

    let {isDark} = useTheme();

    let deleteBook = async(e,id) => {
        e.preventDefault();
        deleteDocument('books',id)
    }

    if(error) {
        return <p>{error}</p>
    }

    return (
        <div>
            {loading && <p>Loading ... </p>}
            {!!books && <div className="grid grid-cols-3 md:grid-cols-5 my-2 gap-3">
                {books.map((book)=>(
                <Link to={`/books/${book.id}`} key={book.id}>
                    <div className={`flex flex-col justify-center items-center border border-gray-200 p-2 min-h-105  transform transition duration-500 hover:translate-y-2 ${isDark ? 'bg-gray-900 border border-indigo-600 text-white' : ''}`} >
                        <img src={bookImg} alt="" className="w-40"/>
                        <div className="text-center space-y-2">
                            <h1 className='font-bold'>{book.title}</h1>
                            <p className='text-sm'>{book.description}</p>
                            <div className="flex flex-wrap justify-between items-center">
                                <div>
                                    {book.categories.map(genre => (
                                        <span className="bg-blue-500 px-2 inline-block m-1 py-1 rounded-full text-white text-sm" key={genre}>{genre}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className='w-full flex justify-between items-center mt-auto px-5'>
                            <Link to={`/edit/${book.id}`}>
                                <img src={editIcon} alt="" className='hover:scale-110 hover:brightness-125' />
                            </Link>
                            <div onClick={(e)=>deleteBook(e,book.id)} >                                
                                <img src={trashIcon} alt="" className='hover:scale-110 hover:brightness-125'/>                                
                            </div>
                        </div>
                    </div>
                </Link>
                ))}
            </div>}
            <ChatUI />
            {books && !books.length && <p className='text-center text-xl text-gray-500'>Search Result Not Found!</p>}
        </div>
    )
}
