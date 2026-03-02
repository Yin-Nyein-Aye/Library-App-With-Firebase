import { useEffect, useState, useRef } from "react";
import {collection, onSnapshot, orderBy, query,doc,deleteDoc, updateDoc, addDoc, serverTimestamp, where} from 'firebase/firestore'
import {db} from '../firebase/index'

export default function useFirestore() {
    
    let getCollection = (colName,condition) => {
        let qCondition = useRef(condition).current; 
        let [error,setError] = useState('');
        let [data,setData] = useState([]);
        let [loading,setLoading] = useState(false);

        useEffect(() => {
            setLoading(true)
            let ref = collection(db,colName);
            let queries = [];
            if(qCondition){
                queries.push(where(... qCondition))
            }        
            queries.push(orderBy('date','desc'));
            let q = query(ref,...queries)
            onSnapshot(q,docs => {
                if (docs.empty) {
                    setError("NO Data Found!!!!");
                } else {
                    let collectionDatas = [];
                    docs.forEach(doc => {
                        let document = {id : doc.id, ...doc.data()}
                        collectionDatas.push(document);
                        setData(collectionDatas);
                        setLoading(false)
                        setError("");
                    })
                }
            })
        },[qCondition]);
        return {error,data,loading}
    }

    let getDocument = (colName,id) => {

        let [error,setError] = useState('');
        let [data,setData] = useState(null);
        let [loading,setLoading] = useState(false); 
        
        useEffect(() => {
              setLoading(true);
              let ref = doc(db,colName,id)
              onSnapshot(ref,doc => {
                if (doc.exists()){
                  let document = {id : doc.id , ...doc.data()}
                  setData(document)
                  setLoading(false);
                  setError('');
                } else {
                  setLoading(false);
                  setError("No Data Found!!!")
                }        
              })
            },[id]);
            return {error,data,loading}
    }

    let addCollection = async(colName,data) => {
        data.date = serverTimestamp();
        let ref = collection(db,colName)
        return addDoc(ref,data)
    }

    let deleteDocument = async(colName,id) => {
        let ref = doc(db,colName,id)
        return deleteDoc(ref);
    }

    let updateDocument = async(colName,id,data) => {
        data.date = serverTimestamp();
        let ref = doc(db,colName,id)
        return updateDoc(ref,data) 
    } 

    return {getCollection,addCollection,deleteDocument,updateDocument,getDocument}
}
