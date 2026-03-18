
function updateClock(){

let time = new Date();

let hours = time.getHours();
let minutes = time.getMinutes();
let seconds = time.getSeconds();

let period = "AM";

if(hours >= 12){
    period = "PM";
}

if(hours > 12){
    hours = hours - 12;
}

let current = hours + ":" + minutes + ":" + seconds + " " + period;

document.getElementById("currenttime").textContent = current;

}

setInterval(updateClock,1000);