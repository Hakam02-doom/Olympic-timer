function time(){
    let element = document.getElementById('olympic-timer')
    let date1 = new Date();
    let date2 = new Date("2028-7-14");
    let date = date2-date1;
    let days = Math.floor(date/(1000*60*60*24))
    let hour = Math.floor((date/(1000*60*60))%24)
    let minute = Math.floor(date/(1000*60)%60)
    let second = Math.floor(date/(1000)%60)
    element.innerHTML = (`Olympics countdown: <br>days ${days} hours ${hour} <br>minutes ${minute} seconds ${second}`)
}
setInterval(time, 1000)
let element = document.getElementById('olympic-timer')

element.style.marginTop = "200px";
element.style.fontSize = "60px";
element.style.fontWeight = "700";
element.style.lineHeight = "1.8";

let svg = document.getElementById('svg1');
const str = "Friday, 21 july 2028 00:00"
svg.style.wordSpacing = "5px";
svg.innerHTML = str;






