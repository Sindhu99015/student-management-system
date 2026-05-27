function login(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "nanditha1@gmail.com" && password === "Nanditha123"){

        alert("Login Successful");

        window.location.href = "dashboard.html";

    }

    else{

        alert("Invalid Email or Password");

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

    for(let i = 1; i < tr.length; i++){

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

function addStudent(){

    let name = document.getElementById("name").value;

    let studentClass = document.getElementById("studentClass").value;

    let marks = document.getElementById("marks").value;

    let fees = document.getElementById("fees").value;

    let table = document.getElementById("studentTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = studentClass;
    row.insertCell(2).innerHTML = marks;
    row.insertCell(3).innerHTML = fees;

    document.getElementById("name").value = "";
    document.getElementById("studentClass").value = "";
    document.getElementById("marks").value = "";
    document.getElementById("fees").value = "";

}