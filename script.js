let btn1 = document.querySelector("#button_1");
let btn2 = document.querySelector("#button_2");
let btn3 = document.querySelector("#button_3");
let btn_left = document.querySelector("#button_left");
let btn_right = document.querySelector("#button_right");
let window1 = document.querySelector("#window_1");
let window2 = document.querySelector("#window_2");
let window3 = document.querySelector("#window_3");
let window4 = document.querySelector("#window_4");
let window5 = document.querySelector("#window_5");
let window6 = document.querySelector("#window_6");
let window7 = document.querySelector("#window_7");
let window8 = document.querySelector("#window_8");

let btn = [btn1, btn2, btn3, btn_left, btn_right]
let window_array = [window4, window5, window6, window7, window8]

let window_number = 0;

let button_number = 0;


function Button1() {
    btn[button_number].classList.remove("button_color");
    button_number = 0;
    btn1.classList.add("button_color");
    window1.classList.remove("window");
    window2.classList.add("window");
    window3.classList.add("window");
}

function Button2() {
    btn[button_number].classList.remove("button_color");
    button_number = 1;
    btn2.classList.add("button_color");
    window1.classList.add("window");
    window2.classList.remove("window");
    window3.classList.add("window");
}

function Button3() {
    btn[button_number].classList.remove("button_color");
    button_number = 2;
    btn3.classList.add("button_color");
    window1.classList.add("window");
    window2.classList.add("window");
    window3.classList.remove("window");
}

function window_clean() {
    for (let i of window_array) {
        i.classList.add("window");
    }
}

function window_choice(i){
    window_array[window_number].classList.remove("window");
}
window_choice(0)

function Button_left() {
    btn[button_number].classList.remove("button_color");
    button_number = 3;
    btn_left.classList.add("button_color");
    window_number = window_number - 1;
    if (window_number === -1) {
        window_number = 4;
    }
    window_clean();
    window_choice(window_number);
}

function Button_right() {
    btn[button_number].classList.remove("button_color");
    button_number = 4;
    btn_right.classList.add("button_color");
    window_number = window_number + 1;
    if (window_number === 5) {
        window_number = 0;
    }
    window_clean();
    window_choice(window_number);
}

btn1.addEventListener("click", Button1);
btn2.addEventListener("click", Button2);
btn3.addEventListener("click", Button3);
btn_left.addEventListener("click", Button_left);
btn_right.addEventListener("click", Button_right);
