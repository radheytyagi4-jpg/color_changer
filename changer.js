

const random = () => {
    let hex = '0123456789ABCDEF'

    let color = '#'

    for( let i =0; i<6; i++){
        color += hex[Math.floor(Math.random() *16)];
    }
    return color;
};

let intervalId;
const startChangingColor = () =>{
    if(!intervalId){
        intervalId = setInterval(changeBgColor,200);
    }
    function changeBgColor (){
        document.body.style.background = random();
    }
};
const stopChangingColor = ()=> {
    clearInterval(intervalId);
    intervalId = null;
};
document.querySelector('#start').addEventListener('click',startChangingColor,false)


document.querySelector('#stop').addEventListener('click',stopChangingColor,false);
