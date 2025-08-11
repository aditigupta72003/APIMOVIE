let dir = "C_TO_F"
export function getDirectiion(){
    return dir
}

export function toggleDirection(){

    dir =  dir === "C_TO_F" ? "F_TO_C" : "C_TO_F"
    return dir
}