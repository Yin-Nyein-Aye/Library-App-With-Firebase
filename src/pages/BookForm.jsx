import { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';
import useTheme from '../hooks/useTheme';
import {db} from '../firebase/index'
import {doc, getDoc } from 'firebase/firestore';
import useFirestore from '../hooks/useFirestore';
import { AuthContext } from '../contexts/authContext';

export default function BookForm() {

  let {id} = useParams();
  let [title,setTitle] = useState('');
  let [description,setDescription] = useState('');
  let [newCategory,setNewCategory] = useState('');
  let [categories,setCategory] = useState([]);
  let navigate = useNavigate();
  let [isEdit,setIsEdit] = useState(false);
  let {updateDocument,addCollection}= useFirestore();
  let {user} = useContext(AuthContext);
  let [file,setFile] = useState(null);
  let [preview,setPreview] = useState(null);

  useEffect(() => {
    if(id) {
      setIsEdit(true);
      let ref = doc(db,'books',id)
      getDoc(ref).then(doc => {
        if(doc.exists()){
          let {title,description,categories} = doc.data();
          setTitle(title)
          setDescription(description)
          setCategory(categories)
        }        
      })
    } else {
      setIsEdit(false);
      setTitle('')
      setDescription('')
      setCategory([])
    }
  },[id]) 

  let HandleCategory = () => {
    if(newCategory){
      if(categories.includes(newCategory)){
        setNewCategory('');
        return;
      }
      setCategory(prev=>[newCategory,...prev]);
      setNewCategory('');
    }
  }

  let bookSubmit = async(e) => {
    console.log('add hit');
    e.preventDefault();
    let bookData = {
      title,
      description,
      categories,
      uid : user.uid
    }
    
    if(isEdit && bookData.title) {
      await updateDocument('books',id,bookData)
    } else if(bookData.title) {
      await addCollection('books',bookData)
    }
    navigate('/home');
  }

  let HandleFile = (e) => {
    setFile(e.target.files[0])
  }

  let handlePreviewImg = (file) => {
    let reader = new FileReader;
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPreview(reader.result);
    }
  }

  useEffect(() => {
    if(file) {
      handlePreviewImg(file)
    }
  },[file])

  let {isDark} = useTheme();

  return (
    <div className={`h-screen`}>
      <form className="w-full max-w-lg mx-auto mt-3" onSubmit={bookSubmit}>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label className={`block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 ${isDark ? 'text-white' : ''}`} htmlFor="grid-password">
              Title
            </label>
            <input value={title} onChange={e=>setTitle(e.target.value)} className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-password" type="text" placeholder="Book Title" />
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label className={`block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 ${isDark ? 'text-white' : ''}`} htmlFor="grid-password">
              Description
            </label>
            <textarea value={description} onChange={e=>setDescription(e.target.value)} className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-password" type="text" placeholder="Book Description" />
            <p className={`text-xs italic ${isDark ? 'text-amber-100' : 'text-gray-600'}`}>Make it as long and as crazy as you'd like</p>
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label className={`block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 ${isDark ? 'text-white' : ''}`} htmlFor="grid-password">
              Category
            </label>
            <div className="flex items-center space-x-2">
              <input value={newCategory} onChange={e=>setNewCategory(e.target.value)}  className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-password" type="text" placeholder="Book Category" />
              <button type='button' className='bg-indigo-600 rounded-lg p-1 mb-3' onClick={HandleCategory}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </button>
            </div>
            <div className='space-x-3'>
              {categories.map(category=>(
                <span className='bg-blue-500 py-1 inline-block my-1 px-2 rounded-full text-sm text-white' key={category}>{category}</span>
              ))
              }
            </div>
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label className={`block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 ${isDark ? 'text-white' : ''}`} htmlFor="grid-password">
              Book Image
            </label>
            <input type="file" name="" id="" onChange={HandleFile} />
            <img src={preview} alt="" className='mt-3' width={150} height={50} />
          </div>
        </div>
        <div>
          <button className='text-white bg-indigo-600 px-3 py-2 rounded-2xl flex justify-center items-center w-full'>
            <span>{isEdit ? "Update Book" : "Create Book"}</span>
          </button>
        </div>
      </form>
    </div>
  )
}
