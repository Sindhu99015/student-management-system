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

function addStudent(){

    let name = document.getElementById("name").value;

    let studentClass = document.getElementById("studentClass").value;

    let marks = document.getElementById("marks").value;

    let fees = document.getElementById("fees").value;

    let student = {
        name:name,
        studentClass:studentClass,
        marks:marks,
        fees:fees
    };

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("studentClass").value = "";
    document.getElementById("marks").value = "";
    document.getElementById("fees").value = "";

}

function displayStudents(){

    let table = document.getElementById("studentTable");

    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Class</th>
            <th>Marks</th>
            <th>Fees</th>
        </tr>
    `;

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.forEach((student)=>{

        let row = table.insertRow();

        row.insertCell(0).innerHTML = student.name;
        row.insertCell(1).innerHTML = student.studentClass;
        row.insertCell(2).innerHTML = student.marks;
        row.insertCell(3).innerHTML = student.fees;

    });

}

function loadAttendance(){

    let table = document.getElementById("attendanceTable");

    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Attendance</th>
        </tr>
    `;

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.forEach((student)=>{

        let row = table.insertRow();

        row.insertCell(0).innerHTML = student.name;

        row.insertCell(1).innerHTML = `
            <select>
                <option>Present</option>
                <option>Absent</option>
            </select>
        `;

    });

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

window.onload = function(){

    if(document.getElementById("studentTable")){

        displayStudents();

    }

    if(document.getElementById("attendanceTable")){

        loadAttendance();

    }

}