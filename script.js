var display = document.querySelector(".display")

function append(value){
    if(display.value === "0"){
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearall(){
    display.value = "0"
}

function del(){
    display.value = display.value.slice(0,-1)
    if(display.value === "") display.value = "0"
}

function calculate(){
    try{
        var expression = display.value.replace(/(\d+\.?\d*)%(\d+\.?\d*)/g, function(match, a, b) {
            return '(' + a + '/100)*' + b;
        });

        console.log("expression:", expression); 

        display.value = Function('"use strict";return (' + expression + ')')()
    }
    catch(e){
        console.log("error:", e); 
        display.value = "ERROR"
    }
}

function flipTheme() {
    var calc   = document.querySelector('.calculator');
    var toggle = document.getElementById('toggle');
    var body = document.querySelector("body");

    var isDark = calc.classList.toggle('dark');
    calc.classList.toggle('light', !isDark);
    toggle.classList.toggle('dark', isDark);
    toggle.classList.toggle('light', !isDark);

    body.classList.toggle('light',!isDark)
    body.classList.toggle('dark',isdark)

    toggle.setAttribute('aria-checked', String(isDark));
}



document.addEventListener('keydown', function(e) {
    
    // Numbers 0-9
    if (e.key >= '0' && e.key <= '9') {
        append(e.key);
    }

    // Operators
    else if (e.key === '+') append('+');
    else if (e.key === '-') append('-');
    else if (e.key === '*') append('*');
    else if (e.key === '/') {
        e.preventDefault();
        append('/');
    }

    // Percentage
    else if (e.key === '%') append('%');

    // Decimal point
    else if (e.key === '.') append('.');

    // Equal - Enter key
    else if (e.key === 'Enter') calculate();

    // Delete - Backspace key
    else if (e.key === 'Backspace') del();

    // Clear All - Escape key
    else if (e.key === 'Escape') clearall();
});