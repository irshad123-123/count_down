let cl = console.log;

const zeroAdd = (num)=>{
    return num < 10 ? `0${num}` : num
}

const count = ()=>{
    const countDown = document.getElementById('countDown')

let currentDay = Date.now()
// cl(currentDay)

let futurDay = new Date("Mar 15 2026 23:59:59").getTime()
// cl(futurDay)

let diff = futurDay - currentDay
// cl(diff)

let days = Math.floor(diff / (1000 * 60 * 60 * 24));
// cl(days)
let hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
// cl(hours)
let minutes = Math.floor((diff / (1000 * 60)) % 60);
// cl(minutes)
let seconds = Math.floor((diff / 1000) % 60);
// cl(seconds)

let result = `${days} Days ${zeroAdd(hours)} Hours ${zeroAdd(minutes)} Min ${zeroAdd(seconds)} Sec`
countDown.innerHTML = result
// cl(days)

if(days<0){
countDown.innerHTML = `Got letter 9LPA`
}

}
setInterval(count, 1000)