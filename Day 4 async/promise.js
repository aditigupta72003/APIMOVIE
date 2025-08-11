
async function fetchAll(url) {
    let arr = [];

    for (let i = 1; i <= 20; i++) {
        let data = fetch(url + "/" + i);  
        arr.push(data);
    }

    let responses = await Promise.all(arr);

    let jsonPromises = responses.map(res => res.json());

    let finalData = await Promise.all(jsonPromises);

    let categoryMap = {};

    finalData.forEach(product => {
        let category = product.category;
        let id = product.id;

        if (!categoryMap[category]) {
            categoryMap[category] = [];
        }

        categoryMap[category].push(id);
    });

    console.log(categoryMap);
}

fetchAll("https://fakestoreapi.com/products");
