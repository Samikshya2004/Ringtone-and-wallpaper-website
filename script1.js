const wrapper= document.querySelector('.wrapper');
const registerLink= document.querySelector('.register-link');
const loginLink= document.querySelector('.login-link');

registerLink.onclick = () => {
    wrapper.classList.add('active');
}

loginLink.onclick = () => {
    wrapper.classList.remove('active');
}

const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const email1 = document.getElementById('email1');
const password1 = document.getElementById('password1');

form.addEventListener('submit', function (event) {
    if (!validate()) {
        event.preventDefault();   // empty form can't be submit
    }
});

// final data validation
const successMsg = () => {
    let formCon;
    formCon = document.getElementsByClassName('input-box');

    let count = 0;

    for (let i = 0; i < formCon.length; i++) {
        if (formCon[i].className === "input-box success") {
            count++;
        }
    }

    if (count === formCon.length) {
        alert('you are Successful complected');
        // Uncomment the line below if you want to display a SweetAlert message
        // swal("Welcome!", "Registration Successful", "success");
    }
}

function isEmail(emailval) {
    const atSymbol = emailval.indexOf("@");   // first position @ not valid
    const dot = emailval.lastIndexOf('.');    // always check last . position

    return (atSymbol < 1 || dot <= atSymbol + 2 || dot === emailval.length - 1) ? false : true;
}

function isEmail(email1val) {
    const atSymbol = email1val.indexOf("@");   // first position @ not valid
    const dot = email1val.lastIndexOf('.');    // always check last . position

    return (atSymbol < 1 || dot <= atSymbol + 2 || dot === email1val.length - 1) ? false : true;
}

function validate() {
    const usernameval = username.value.trim();     // .value.trim() => unused white space remove
    const emailval = email.value.trim();
    const passwordval = phone.value.trim();
    const email1val = email1.value.trim();
    const password1val = password1.value.trim();

    let isValid = true; 

    if (usernameval === "") {
        setErrorMsg(username, 'Username cannot be blank');
        isValid = false;
    } else if (usernameval.length < 3) {
        setErrorMsg(username, 'Username should be at least 3 characters long');
        isValid = false;
    } else {
        setSuccessMsg(username);
    }

    if (emailval === "") {
        setErrorMsg(email, 'Email cannot be blank');
        isValid = false;
    } else if (!isEmail(emailval)) {           // isEmai() --> check email is correct or not
        setErrorMsg(email, 'Not a valid email');
        isValid = false;
    } else {
        setSuccessMsg(email);
    }

    if (passwordval === "") {
        setErrorMsg(password, 'Password cannot be blank');
        isValid = false;
    } else if (passwordval.length <= 5) {
        setErrorMsg(password, 'Password should be at least 6 characters long');
        isValid = false;
    } else {
        setSuccessMsg(password);
    }

    if (email1val === "") {
        setErrorMsg(email, 'Email cannot be blank');
        isValid = false;
    } else if (!isEmail(email1val)) {           // isEmai() --> check email is correct or not
        setErrorMsg(email, 'Not a valid email');
        isValid = false;
    } else {
        setSuccessMsg(email);
    }

    if (password1val === "") {
        setErrorMsg(password1, 'Password cannot be blank');
        isValid = false;
    } else if (password1val.length <= 5) {
        setErrorMsg(password, 'Password should be at least 6 characters long');
        isValid = false;
    } else {
        setSuccessMsg(password);
    }
    
    function setErrorMsg(input, errormsgs) {
        const inputBox = input.parentElement;
        const small = inputBox.querySelector('small');
        inputBox.className = "input-box error";       // with help of (.className) we can add class error in html
        small.innerText = errormsgs;
    }
    
    
    
    function setSuccessMsg(input) {
        // Only set the success class, no need to pass the input
        const inputBox = input.parentElement;
        inputBox.className = "input-box success";
    }


}
