
//  async function fetchAll(url){
//     let arr=[]
//     for(let i=1; i<=20;i++){
//         let data = fetch(url + i)
//         arr.push(data)

//     }

//     let res = await Promise.all(arr)
//     console.log(res)
//  }

//  fetchAll("https://fakestoreapi.com/products")


global.fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));


async function fetchAll(url){
    let arr = [];

    for(let i = 1; i <= 20; i++){
        let data = fetch(url + "/" + i);  
        arr.push(data);
    }
    let responses = await Promise.all(arr);

    let jsonPromises = responses.map(res => res.json());

    let finalData = await Promise.all(jsonPromises);

    console.log(finalData); 
}

fetchAll("https://fakestoreapi.com/products");

