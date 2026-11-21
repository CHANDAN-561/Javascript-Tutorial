const day = document.getElementById('day');
const time = document.getElementById('time');
const date = document.getElementById('date');

setInterval(function(){
    const currentDate = new Date();
    time.textContent = currentDate.toLocaleTimeString();

    day.innerText = currentDate.toLocaleString('default', {weekday: "long"});
    time.innerText = currentDate.toLocaleTimeString();
    
    date.innerText = currentDate.toLocaleDateString('en-In', {day:'2-digit', month: '2-digit', year: 'numeric'}).replaceAll('/',' : ');
}, 1000);

