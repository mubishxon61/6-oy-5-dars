import { useEffect, useState } from "react"
import { BASE_API } from "../api/url"
function useFetch(){
    const [data, setData]= useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    async function getData() {
        setLoading(true)
        try{
           const response = await fetch(BASE_API);
           if(!response.ok){
            throw new Error("Ma'lumot olib kelishda xatolik:" + response.status)
           }
           const data = await response.json();

           setData(data.data)
        }catch(error){
           setError(error.massage)
        }finally{
            setLoading(false)
        }
        
    }
    useEffect(()=>{
    getData()
    },[])

    return {loading, error, data};
}
export default useFetch