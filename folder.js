const toogle_bar = document.querySelector('.toogle-bar');
const nav_list =  document.querySelector('.nav-list');
toogle_bar.addEventListener('click' , ()=>{
    nav_list.classList.toggle('nav-list-toggle');
    toogle_bar.classList.toggle('toggle-active');
})

const hover_images = document.querySelectorAll('.hoverimages');
hover_images.forEach((pic)=>{
    pic.addEventListener('mouseover' , ()=>{
        pic.style.transform = 'scale(1.09)';

    });

    pic.addEventListener('mouseout' , ()=>{
        pic.style.transform = 'scale(1)';
    })
});


const form = document.querySelector('.form');
const username = document.querySelector('#username');
const password = document.querySelector('#password');
const confirm_password = document.querySelector('#confirm_password');
const email = document.querySelector('#email');
const submit_btn = document.querySelector('#submit-btn');
const warning_sign = document.querySelectorAll('form i');
const signup = document.querySelector('#signup');

username.addEventListener('input', ()=>{
    signup.innerHTML = `Hello <span>${username.value}</span>`
});

localStorage.removeItem('save_object');

let get_object = JSON.parse(localStorage.getItem('save_object'));

if(get_object){
    username.value = get_object.user;
    password.value = get_object.password;
    confirm_password.value = get_object.confirmed_pass;
    email.value = get_object.mail;

}

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(!/\d/.test(username.value) || username.value.length <= 2){
        alert(`Your username ${username.value} is invalid`);    
        warning_sign[0].style.opacity = '1';
        setTimeout(()=>{
            warning_sign[0].style.opacity = '0';
        }, 3000);
        return;
    };
    if(!/\d/.test(password.value)){
        alert('Password should contain a number!');
        warning_sign[1].style.opacity = '1';
        setTimeout(()=>{
            warning_sign[1].style.opacity = '0';
        },3000);
        return;
    };

    if(password.value.length < 3){
        alert('Password should be more than 3 character');
        warning_sign[1].style.opacity = '1';
        setTimeout(()=>{
            warning_sign[1].style.opacity = '0'
        },3000);
        return;
    };

    if(confirm_password.value !== password.value){
        alert('Password should match');
        warning_sign[2].style.opacity = '1';
        setTimeout(()=>{
            warning_sign[2].style.opacity = '0';
        },3000);
        return;
    }

    let saved_info = {
        user: username.value,
        pass: password.value,
        confirmed_pass: confirm_password.value,
        mail: email.value
    }
    localStorage.setItem('save_object' , JSON.stringify(saved_info));
    form.submit();
})

submit_btn.addEventListener('click', ()=>{
    send_cred();
})


async function send_cred() {
    try{
        const send_data = await fetch("https://jsonplaceholder.typicode.com/posts", {
            "method": "POST",
            "headers":{
                "Content-Type": "application/json"
            },
            "body": JSON.stringify({
                "user": `${username.value}`,
                "Password": `${password.value}`,
                "Email": `${email.value}`

            })
        })

        const data = await send_data.json();
        console.log(data);
    }
    catch(error) {
        console.log(`Error found: ${error}`)
    }
}

const darkmode = document.querySelector('#darkmode')
const body = document.querySelector("#body");
const heads = document.querySelectorAll('h1 , h2 , p , li , td , th , nav , label ');
const foot = document.querySelector('.footer');

darkmode.addEventListener('click' , ()=>{
    body.classList.toggle('switch');
    nav_list.classList.toggle('switched');
    foot.classList.toggle('footcolor')

    heads.forEach((item)=>{
        item.classList.toggle('shift');
    })

})