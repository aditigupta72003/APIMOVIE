import { cToF, fToC } from "./util/convert.js";
import { getDirectiion, toggleDirection } from "./state/direction.js";
import { input, toggleBtn, updateResult, syncUIwithState , validateTemperature} from "./dom/dom.js";

syncUIwithState()

toggleBtn.addEventListener("click", ()=>{
    toggleDirection ()
    syncUIwithState()

} );

document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "t") {
        toggleDirection();
        syncUIwithState();
    }
});


// Block any invalid character before it appears
input.addEventListener("beforeinput", (e) => {
    if (e.inputType.startsWith("delete")) return; // allow delete/backspace

    const newValue =
        input.value.slice(0, input.selectionStart) +
        (e.data ?? "") +
        input.value.slice(input.selectionEnd);

    if (!validateTemperature(newValue)) {
        e.preventDefault(); // block the keystroke or paste
    }
});

// Convert after valid change
input.addEventListener("input", handleInput);

function handleInput(e) {
    const num = parseFloat(e.target.value);

    if (isNaN(num)) {
        updateResult("-");
        return;
    }

    

    if(getDirectiion() == "C_TO_F"){
        updateResult(cToF(num).toFixed(2) + " degree F")
    }
    else{
        updateResult(fToC(num).toFixed(2)+ "degree C")
    }
}

