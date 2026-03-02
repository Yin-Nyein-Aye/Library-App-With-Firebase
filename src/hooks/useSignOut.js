import { signOut } from 'firebase/auth';
import { useState } from 'react'
import {auth} from '../firebase/index'

export default function useSignOut() {

    let [error,setError] = useState(null);
    let [loading,setLoading] = useState(false);

    let logOut = async () => {
        try {
            setLoading(true);
            let res = await signOut(auth)
            setLoading(false);
            setError('');
            return res.user
        } catch(e) {
            setLoading(false)
            setError(e.message)
        }
    }

  return {error,loading,logOut}
}
