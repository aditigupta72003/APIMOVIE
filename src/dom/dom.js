import { getDirectiion } from "../state/direction.js"

let heading = document.createElement("hi")
heading.innerText = "Temperature Converter"

 export let input = document.createElement("input")

 export let toggleBtn = document.createElement("button")
let result = document.createElement("h3")

document.body.append(heading, input, toggleBtn, result)

export function validateTemperature(value) {
    let hasDecimal = false;
    let hasMinus = false;

    for (let i = 0; i < value.length; i++) {
        let char = value[i];

        if (char >= "0" && char <= "9") {
            continue; // valid digit
        }

        if (char === ".") {
            if (hasDecimal) return false; // already has decimal
            hasDecimal = true;
            continue;
        }

        if (char === "-") {
            if (i !== 0 || hasMinus) return false; // must be first char & only one
            hasMinus = true;
            continue;
        }

        return false; // any other character is invalid
    }

    return true;
}

export function updateResult(text){
    result.textContent = text;
}

export function syncUIwithState(){
    if(getDirectiion() == "C_TO_F"){
        input.placeholder= "degree C"
        toggleBtn.textContent = "switch to degree F -> degree C"

    }
    else{
        input.placeholder = "degree F"
        toggleBtn.textContent = "switch to degree C -> degree F"
    }

    updateResult("-")
    input.value = ""
}