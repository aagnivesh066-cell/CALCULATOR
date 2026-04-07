var screen = document.getElementById("screen")
function btnClick(value){
    screen.value += value
}
function clearScreen(){
    screen.value =""
}
function findResult(){

    try {screen.value = eval(screen.value)
        
    } catch (error) {
         screen.value = "error"
    }
    
}
function erase(){
    screen.value -= value
}
function deltLast(){
    screen.value = screen.value.slice(0,-1)
}