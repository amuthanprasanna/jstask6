//  Digital Clock
function showTime() {
  //  Current time
  let now = new Date();

  //  Format time using toLocaleTimeString()
  let time = now.toLocaleTimeString();

  //  Display time
  document.getElementById("clock").textContent = time;
}

//  Update every second using setInterval()
setInterval(showTime, 1000);

//  ShowTime
showTime();