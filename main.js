let alarmMusic = document.getElementById("alarmMusic");
let setAlarm = document.getElementById("setAlarm");
let stopAlarm = document.getElementById("stopAlarm");
let Time = document.getElementById("Time");
let selectedTIme;
let alarmPlayed = false;


Time.addEventListener("change", function(e){
    selectedTIme = this.value;
    if(selectedTIme){
        console.log("Time set to:" + selectedTIme);
        
    }
})
setAlarm.addEventListener("click", function(e){
e.preventDefault();
if(!selectedTIme){
    console.log("Select time first");
    return;
}

alarmPlayed = false;
alarmInterval = setInterval(() => {
    let date = new Date();
    let timer = date.toLocaleTimeString("uz-UZ").split(":").slice(0, 2).join(":");
    console.log(timer);
    if(timer === selectedTIme && !alarmPlayed){
        alarmPlayed = true;
        alarmMusic.play()
    }
}, 1000);
if(alarmInterval){
    console.log("Alarm already set");
    return;
}
})
stopAlarm.addEventListener("click", function(e){
    e.preventDefault();
    alarmInterval = clearInterval()
    alarmMusic.pause()
})