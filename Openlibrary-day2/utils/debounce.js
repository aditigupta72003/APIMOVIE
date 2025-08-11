export function debounce(fn, delay=300){

    let t= null;
    return (...args)=>{

        if(t) clearTimeout(t);//if t exiists clear previous timeiut
        t = setTimeout(()=> fn(...args),delay) // calling new timeout


    }
}