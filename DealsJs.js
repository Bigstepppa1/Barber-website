const img = document.querySelectorAll('.images img');
const nextBtn = document.querySelector('#nextBtn');
const backBtn = document.querySelector('#backBtn');
const allother = document.querySelectorAll('.images div p');
let index = 0;

for(let i = 1; i<img.length; i++){
    img[i].style.display = 'none';
    allother[i].style.display = 'none';

}

nextBtn.addEventListener('click' , ()=>{
    img[index].style.display = 'none';
    allother[index].style.display = 'none';
    index++;
    if(index == img.length){
        index = 0;
    }
    img[index].style.display = 'block';
    allother[index].style.display = 'block';
});

backBtn.addEventListener('click' , ()=>{
    img[index].style.display = 'none';
    allother[index].style.display = 'none';
    index--;
    if(index < 0){
        index = img.length - 1;
        index = allother.length - 1;
    }
    img[index].style.display = 'block';
    allother[index].style.display = 'block';
})

const purchaseArea = document.querySelector('#purchaseArea');
const counter = document.querySelector('#counter');
const buyBtn = document.querySelector('#buyBtn');
const total = document.querySelector('#total');

const prices = {
    shampoo: 60,
    clippers:30, 
    detangler:100

}

buyBtn.addEventListener('click' , ()=>{
    calculate();

})

purchaseArea.addEventListener('keydown' , (e)=>{
    if(e.key == "Enter"){
        calculate();
    }
})

function calculate(){
    let purchaseItem = purchaseArea.value.toLowerCase();
    let valuegotten = counter.value;
    if(purchaseItem == 'shampoo'){
        let result = prices.shampoo * valuegotten;
        total.textContent = `Your total is $${result}`;
        
    }
    else if(purchaseItem == "clippers"){
        let result = prices.clippers * valuegotten;
        total.textContent = `Your total is $${result}`;
    }
    else if(purchaseItem == 'detangler'){
        let result = prices.detangler * valuegotten ;
        total.textContent = `Your total is $${result}`;
    }
    else{
        alert('invalid!');
    }
    purchaseArea.value = "";
    counter.value = 1;

}