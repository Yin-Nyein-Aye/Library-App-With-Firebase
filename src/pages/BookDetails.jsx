import { useContext, useState } from 'react'
import { Link, useParams } from 'react-router'
import bookImg from './../assets/book.jpg'
import useTheme from '../hooks/useTheme'
import editIcon from '../assets/edit.svg'
import useFirestore from '../hooks/useFirestore'
import { AuthContext } from '../contexts/authContext'

export default function BookDetails() {

    let {id} = useParams();
    let {isDark} = useTheme();
    let {user} = useContext(AuthContext);

    let {getDocument} = useFirestore();
    let {error,data : book,loading} = getDocument('books',id) ;    

    if(error) {
      return <p>{error}</p>
    }

    return (
      <div className={`${isDark ? 'text-white' : ''}`}>
        {loading && <p>Loading ... </p>}
        <div className='grid grid-cols-2'>
          <div className='flex justify-center'>
            <img src={bookImg} alt="" className='w-[50%]' />
          </div>
          <div>
            {book && 
              <div className="space-y-4">
                <h1 className={`font-bold text-3xl`}>{book.title}</h1>
                <div className='space-x-3'>
                  {book.categories.map(c => (
                    <span className='bg-blue-500 px-2 py-1 rounded-full text-white text-sm inline-block mt-3' key={c}>{c}</span>
                  ))}
                </div>
                <p>{book.description}</p>
                <Link to={`/edit/${book.id}`}>
                  <img src={editIcon} alt="" className='hover:scale-110 hover:brightness-125' />
                </Link>
              </div>
            }
          </div>
        </div>
        <div>
          <h3 className='font-bold text-xl text-indigo-600 my-5 text-center'>My Note</h3>
          <textarea className='p-3 shadow-md border border-fuchsia-100 w-full bg-gray-50' cols={30} rows={5}></textarea>
          <div className='flex items-center justify-end'>
            <button className='text-white bg-indigo-600 p-1 rounded-lg hover:bg-indigo-700'>
              <span className=''>Add Note</span>
            </button>
          </div>
          <div className='shadow-md border border-fuchsia-100 my-5 p-5'>
            <div className='flex space-x-3'>
              <img src="https://img.freepik.com/premium-photo/cartoon-girl-with-long-black-hair-wearing-blue-dress-sneakers_1034043-113815.jpg?semt=ais_user_personalization&w=740&q=80" alt="" className='w-12 rounded-full'/>
              <div className=''>
                <h3>{user.email}</h3>
                <div className='text-gray-400'>20.6.2024</div>
              </div>
            </div>
            <div className='mt-3'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi soluta iusto culpa illum! Porro, voluptatem! Nam possimus incidunt commodi mollitia consectetur delectus veniam. Voluptate quam, facere nesciunt quaerat ut debitis.
            </div>
          </div>
        </div>
      </div>
    )
}
