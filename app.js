let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

function renderTable() {
    table.innerHTML = "";
    students.forEach((student, index) => {
        table.innerHTML += `
        <tr>
        <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.email}</td>
            <td>${student.contact}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
        </td>
        </tr>
    `;
    });
}

form.addEventListener("submit", function (err) {
    err.preventDefault();

    const name = document.getElementById("name").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();

    for (let char of name) {
        if (!((char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z') || char === ' ')) {
            alert("Student name should only contain alphabets");
            return;
        }
    }
    if (isNaN(id)) {
        alert("Student ID should only contain numbers");
        return;
    }

    if (isNaN(contact)) {
        alert("Contact number should only contain digits");
        return;
    }

    if (contact.length < 10) {
        alert("Contact number must have at least 10 digits");
        return;
    }
    const student = { name, id, email, contact };

    if (editIndex === -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
    }

    localStorage.setItem("students", JSON.stringify(students));
    form.reset();
    renderTable();
});

function editStudent(index) {
    const student = students[index];
    document.getElementById("name").value = student.name;
    document.getElementById("studentId").value = student.id;
    document.getElementById("email").value = student.email;
    document.getElementById("contact").value = student.contact;
    editIndex = index;
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    renderTable();
}

renderTable();
