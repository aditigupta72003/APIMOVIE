 export async function getJSON(url){
    try{
        const res = await fetch(url, {headers: {Accept:"application/json"}})//we can pass abortcontroller we can cancell fetch req anytime, settimeout also
        if(!res.ok) throw Error("Request Failed")
            return await res.json()

    } catch{
        throw new Error("Request Failed")

    }
}