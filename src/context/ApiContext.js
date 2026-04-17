import {createContext, useState, useEffect} from 'react';
import { axiosInstance } from './axiosInstance';

export const ApiContext = createContext();

export const ApiProvider = ({children}) => {
    const [temaLista, setTemaLista] = useState([]);
    const [szavakLista, setSzavakLista] = useState([]);
    const [temaSzavakLista, setTemaSzavakLista] = useState([]);

    const getTemaAdat = async () => {
        try{
            const response = await axiosInstance.get('/tema');
            setTemaLista(response.data);
        }catch(error){
            console.error("Hiba a lekérésnél");
        }
    }

    const getSzavakAdat = async () => {
        try{
            const response = await axiosInstance.get('/szavak');
            setSzavakLista(response.data);
        }catch(error){
            console.error("Hiba a lekérésnél");
        }
    }

    const getTemaSzavakAdat =  async () => {
        try{
            const response = await axiosInstance.get('/szavak/tema');
            setTemaSzavakLista(response.data);
        }catch(error){
            console.error("Hiba a lekérésnél");
        }
    }

    useEffect(()=>{
        getTemaAdat();
        getSzavakAdat();
        getTemaSzavakAdat();
    },[])


    return (
        <ApiContext.Provider value={{temaLista, szavakLista, temaSzavakLista}}>
            {children}
        </ApiContext.Provider>
    )

}