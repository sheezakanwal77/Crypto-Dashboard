// ======================
// DARK MODE
// ======================

const themeToggle =
document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="light"){

document.body.classList.add(
"light-mode"
);

themeToggle.innerHTML =
'<i class="bi bi-sun-fill"></i>';

}

themeToggle.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"light-mode"
);

if(
document.body.classList.contains(
"light-mode"
)
){

localStorage.setItem(
"theme",
"light"
);

themeToggle.innerHTML =
'<i class="bi bi-sun-fill"></i>';

}else{

localStorage.setItem(
"theme",
"dark"
);

themeToggle.innerHTML =
'<i class="bi bi-moon-fill"></i>';

}

}
);

// ======================
// COUNTERS
// ======================

function animateCounter(
id,
target,
prefix="",
suffix=""
){

let current = 0;

const element =
document.getElementById(id);

const speed =
target / 80;

const timer =
setInterval(()=>{

current += speed;

if(current >= target){

current = target;
clearInterval(timer);

}

element.innerText =
prefix +
Math.floor(current).toLocaleString() +
suffix;

},20);

}

animateCounter(
"portfolioValue",
125000,
"$"
);

animateCounter(
"coinCount",
12
);

animateCounter(
"tradeCount",
184
);

animateCounter(
"profitValue",
24,
"",
"%"
);

// ======================
// LIVE CRYPTO PRICES
// ======================

const btc =
document.getElementById("btcPrice");

const eth =
document.getElementById("ethPrice");

const sol =
document.getElementById("solPrice");

let btcPrice = 64500;
let ethPrice = 3450;
let solPrice = 152;

setInterval(()=>{

btcPrice +=
Math.floor(
Math.random()*400-200
);

ethPrice +=
Math.floor(
Math.random()*50-25
);

solPrice +=
Math.floor(
Math.random()*8-4
);

btc.innerText =
"$" +
btcPrice.toLocaleString();

eth.innerText =
"$" +
ethPrice.toLocaleString();

sol.innerText =
"$" +
solPrice.toLocaleString();

},3000);

// ======================
// PORTFOLIO CHART
// ======================

new Chart(
document.getElementById(
"portfolioChart"
),
{
type:"line",

data:{

labels:[
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun",
"Jul",
"Aug"
],

datasets:[{

label:"Portfolio Value",

data:[
50000,
62000,
70000,
83000,
95000,
102000,
114000,
125000
],

borderColor:"#f59e0b",

backgroundColor:
"rgba(245,158,11,.2)",

fill:true,

tension:.4

}]

},

options:{

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{
labels:{
color:"#ffffff"
}
}

},

scales:{

x:{
ticks:{
color:"#ffffff"
}
},

y:{
ticks:{
color:"#ffffff"
}
}

}

}

}
);

// ======================
// ASSET ALLOCATION
// ======================

new Chart(
document.getElementById(
"allocationChart"
),
{
type:"doughnut",

data:{

labels:[
"Bitcoin",
"Ethereum",
"Solana",
"Others"
],

datasets:[{

data:[
50,
25,
15,
10
],

backgroundColor:[

"#f59e0b",
"#3b82f6",
"#10b981",
"#ef4444"

]

}]

},

options:{

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{

position:"bottom",

labels:{
color:"#ffffff"
}

}

}

}

}
);

// ======================
// SEARCH COINS
// ======================

const search =
document.getElementById(
"searchCoin"
);

search.addEventListener(
"keyup",
()=>{

const value =
search.value.toLowerCase();

const rows =
document.querySelectorAll(
"#coinTable tr"
);

rows.forEach(row=>{

row.style.display =

row.innerText
.toLowerCase()
.includes(value)

? ""

: "none";

});

}
);

// ======================
// ADD COIN
// ======================

const addCoinBtn =
document.getElementById(
"addCoinBtn"
);

const coins = [

"Cardano",
"Dogecoin",
"Avalanche",
"Chainlink",
"Polygon",
"Litecoin"

];

addCoinBtn.addEventListener(
"click",
()=>{

const coin =
coins[
Math.floor(
Math.random()*
coins.length
)
];

const price =
Math.floor(
Math.random()*500
)+10;

const table =
document.getElementById(
"coinTable"
);

table.innerHTML += `

<tr>

<td>${coin}</td>

<td>$${price}</td>

<td class="green">
+${Math.floor(Math.random()*10)}%
</td>

<td>Bullish</td>

</tr>

`;

}
);

// ======================
// ACTIVITY FEED
// ======================

const activityList =
document.getElementById(
"activityList"
);

const activities = [

"Bought Bitcoin",

"Sold Ethereum",

"Added Solana",

"Portfolio Rebalanced",

"Price Alert Triggered",

"New Coin Added",

"Trade Executed"

];

setInterval(()=>{

const li =
document.createElement("li");

li.innerText =

activities[
Math.floor(
Math.random()*
activities.length
)
];

activityList.prepend(li);

if(
activityList.children.length > 8
){

activityList.removeChild(
activityList.lastElementChild
);

}

},5000);

// ======================
// NOTIFICATION BELL
// ======================

const bell =
document.querySelector(
".notification"
);

bell.addEventListener(
"click",
()=>{

alert(
"4 New Market Alerts"
);

}
);

// ======================
// PROFILE
// ======================

const profile =
document.querySelector(
".profile"
);

profile.addEventListener(
"click",
()=>{

alert(
"Profile Settings Coming Soon"
);

}
);

// ======================
// SIDEBAR ACTIVE
// ======================

const navItems =
document.querySelectorAll(
".nav-item"
);

navItems.forEach(item=>{

item.addEventListener(
"click",
()=>{

navItems.forEach(nav=>{

nav.classList.remove(
"active"
);

});

item.classList.add(
"active"
);

}
);

});

// ======================
// CONNECT WALLET
// ======================

document
.querySelector(".hero-btn")
.addEventListener(
"click",
()=>{

alert(
"Wallet Connected Successfully!"
);

}
);

// ======================
// PAGE READY
// ======================

console.log(
"CryptoVision Pro Loaded"
);