//search bar
function filterPdt() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const mother = document.querySelector('.mother');
    const notFound = document.getElementById('notFound');

    if (!mother) return;

    const cards = mother.querySelectorAll('.product-card');
    let visibleCount = 0;

    cards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        const img = card.querySelector('img');
        const alt = img ? img.alt.toLowerCase() : '';

        if (text.includes(query) || alt.includes(query)) {
            card.style.display = '';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    if (notFound) {
        notFound.textContent = visibleCount === 0
            ? 'No matching equipment found!' : '';
    }
}




// home page slides
const slides = document.querySelectorAll('.slide');
let index = 0;
if (slides.length > 0) {
    slides[index].classList.add('active');
    setInterval(() => {
        slides[index].classList.remove('active');
        index = (index + 1) % slides.length;
        slides[index].classList.add('active');
    }, 4000);
}

//signup form
function signUp() {
    let nation = document.getElementById("nation").value;
    let name = document.getElementById("name").value;
    let phoN = document.getElementById("number").value;
    let mail = document.getElementById("email").value;
    let place = document.getElementById("place").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirm").value;
    let selectedRadio = document.querySelector('input[name="gender"]:checked');
    let emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0.-9.-]+\.[a-zA-Z]{2,6}$/;





    if (name == "") {
        document.getElementById("see").innerHTML = "Enter FullName please!";
        return false;
    }


    if (nation == "") {
        document.getElementById("see").innerHTML = "Enter your Nationality please!";
        return false;
    }

    if (place == "") {
        document.getElementById("see").innerHTML = "Place of residence required!";
        return false;
    }
    if (phoN == "") {
        document.getElementById("see").innerHTML = "Enter phone Number please!";
        return false;
    }

    if (mail == "") {
        document.getElementById("see").innerHTML = "Please enter Email!";
        return false;
    }

    if (!emailPattern.test(mail)) {
        document.getElementById("see").innerHTML = "Please enter a valid Email Address!";
        return false;
    }
    if (password == "") {
        document.getElementById("see").innerHTML = "Password required!";
        return false;
    }
    if (password.length < 8) {
        document.getElementById("see").innerHTML = "Password must be at least 8 characters";
        return false;
    }
    if (confirmPassword == "") {
        document.getElementById("see").innerHTML = "Confirm Your password!";
        return false;
    }
    if (password !== confirmPassword) {
        document.getElementById("see").innerHTML = "Passwords do not match!";
        return false;
    }
    if (!selectedRadio) {
        document.getElementById("see").innerHTML = "Please select your gender!";
        return false;
    }

    else {
        document.getElementById("see").innerHTML = "Registration successful! You can now log in.";
        return false;
    }

}


//login form
function login() {
    let userInput = document.getElementById("userInput").value;
    let password = document.getElementById("pass").value;



    if (userInput === "") {
        document.getElementById("show").innerHTML = "Please enter UserName/Email";
        return false;
    }
    if (password == "") {
        document.getElementById("show").innerHTML = "Please enter password";
        return false;
    }
    if (userInput === "Eriot Anderman" && password === "12345678") {
        document.getElementById("show").innerHTML = "Login successful!, click next to continue"

    }
    else {

        document.getElementById("show").innerHTML = "Enter valid password or Username/Email";

    }
    return false;
}

//eventListener on interest page* /
document.addEventListener('DOMContentLoaded', () => {
    let buttons = document.querySelectorAll('.hover');
    buttons.forEach((btn) => {
        btn.style.transition = 'all 0.25s ease';


        btn.addEventListener('mouseenter', () => {
            /*looking for emergency*/
            if (btn.textContent.includes('Emergency')) {
                btn.style.backgroundColor = 'darkred';/*emergency button changing to dark red*/
            } else {
                btn.style.backgroundColor = 'seagreen';/*other buttons changing to seagreen color on mouseenter*/
            }


            btn.style.transform = 'translateY(-3px)';
            btn.style.boxShadow = '0 6px 12px gray';

        });
        btn.addEventListener('mouseleave', () => {/*on mouseleave buttons take back their original color*/
            btn.style.backgroundColor = '';
            btn.style.transform = '';
            btn.style.boxShadow = '';
        });
    });
});
/* interest buttons not in use */
function emerg() {
    alert("Service currently not available!");
}