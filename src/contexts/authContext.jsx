import { onAuthStateChanged } from "firebase/auth";
import { createContext, useEffect, useReducer } from "react";
import { auth } from "../firebase";

const AuthContext = createContext();

let AuthReducer = (state,action) => {
  switch(action.type) {
    case 'LOG-IN' :
      return {...state,user : action.payload}
    case 'LOGOUT' :
      return {...state,user : null}
    case 'AUTH-READY' :
      return {...state, authReady : true}
    default :
     return state;
  }
}

export default function AuthContextProvider({children}) {
  let [state,dispatch] = useReducer(AuthReducer,{user : null ,authReady : false})
  useEffect(() => {
    onAuthStateChanged(auth,(user) => {
      dispatch({type : 'AUTH-READY'})
      if(user) {
        dispatch({type : 'LOG-IN', payload : user})
      } else {
        dispatch({type : 'LOGOUT'})
      }
    })
  },[])

  return (
    <AuthContext.Provider value={state}>
      {children}
    </AuthContext.Provider>
  )
}

export {AuthContext,AuthContextProvider}