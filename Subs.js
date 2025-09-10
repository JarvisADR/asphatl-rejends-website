let bars = document.querySelector("#bars") 
            let menu = document.querySelector("#menu") 

            bars.addEventListener("click",()=>{
                menu.classList.toggle("openmenu")
})

function validateform() {
    const username = document.getElementById("username").value
    const email = document.getElementById("email").value
    const checkMale = document.getElementById("check-male");
    const checkFemale = document.getElementById("check-female");
    const birth = document.getElementById("birth");
    const phone = document.getElementById("phone");
    const checkTerm = document.getElementById("check-term");


    if(username.length < 5 || username.length > 20){
        alert("Username must be between 5-20 characters");
        return false;
    }

    else if(!email.endsWith('@gmail.com')){
        alert("Email must end with @gmail.com");
        return false;
    }

    else if(!checkMale.checked && !checkFemale.checked){
        alert("Gender must be selected");
        return false;
    }
    
    else if(!birth.value){
        alert("Birth must be selected");
        return false;
    }

    else if(!phone.value){
        alert("Phone number must be inputed");
        return false;
    }

    else if(!checkTerm.checked){
        alert("Term must be checked");
        return false;
    }

    else{
        alert("Success");
        return true;
    }
}

document.querySelector("form").addEventListener("submit", validateform);