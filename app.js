const dropdown= document.querySelectorAll(".dropdown select");
const btn= document.querySelector("button");
const msg= document.querySelector(".msg");
const fromCurr= document.querySelector(".from select");
const toCurr= document.querySelector(".to select");
const exchange= document.querySelector("i")
const exchange_rate= document.querySelector(".exchange-rate")
const exchange_msg= document.querySelector("#exchange");

for(let select of dropdown){
    for(currcode in countryList){
        let newOption= document.createElement("option");
        newOption.innerText= currcode;
        newOption.value= currcode;
        if(select.name == "from" && currcode === "USD")
            newOption.selected= "selected";
        else if(select.name === "to" && currcode === "INR")
            newOption.selected= "selected";
        select.append(newOption);
    }
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target);
    })
}

const updateFlag= (element)=>{
    let currCode= element.value;
    let countryCode = countryList[currCode];
    let newSrc= `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img= element.parentElement.querySelector("img");
    img.src= newSrc;
}

const updateMsg = async ()=>{
    let amount= document.querySelector(".amount input");
    let amtval= amount.value;

    if(amtval <1){
        amtval = 1;
        amount.value= "1";
    }
    
    const URL= `https://api.frankfurter.dev/v2/rate/${fromCurr.value}/${toCurr.value}`;
    let responce= await fetch(URL);
    let data= await responce.json();
    let rate= data["rate"];
    msg.innerText= `${amtval} ${fromCurr.value} = ${(amtval*rate).toFixed(2)} ${toCurr.value}`;

    exchange_rate.innerText= `1 ${fromCurr.value} = ${(rate).toFixed(2)} ${toCurr.value}`;
}

btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    await updateMsg();
    exchange_rate.classList.add("show");
    exchange_msg.style.display= "block";
    msg.style.display= "block";
})

exchange.addEventListener("click", async ()=>{
    let temp= fromCurr.value;
    fromCurr.value= toCurr.value;
    toCurr.value= temp;
    updateFlag(fromCurr);
    updateFlag(toCurr);
    await updateMsg();
    exchange.classList.toggle("rotate");
})
