function login(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "admin@gmail.com" && password === "1234"){

        alert("Login Successful");

        window.location.href = "dashboard.html";

    }

    else{

        alert("Invalid Login");

    }

}

function logout(){

    alert("Logged Out");

    window.location.href = "login.html";

}

function searchStudent(){

    let input = document.getElementById("search").value.toLowerCase();

    let table = document.getElementById("studentTable");

    let tr = table.getElementsByTagName("tr");

    for(let i=1; i<tr.length; i++){

        let td = tr[i].getElementsByTagName("td")[0];

        if(td){

            let textValue = td.textContent || td.innerText;

            if(textValue.toLowerCase().indexOf(input) > -1){

                tr[i].style.display = "";

            }

            else{

                tr[i].style.display = "none";

            }

        }

    }

}