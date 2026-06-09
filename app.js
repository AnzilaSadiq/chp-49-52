// Question 01:

// function showData(event) {
//   event.preventDefault();

//   let name = document.getElementById("name").value;
//   let email = document.getElementById("email").value;
//   let password = document.getElementById("password").value;

//   document.getElementById("result").innerHTML = `
//                 <p><strong>Name:</strong> ${name}</p>
//                 <p><strong>Email:</strong> ${email}</p>
//                 <p><strong>Password:</strong> ${password}</p>
//             `;
// }

// Question 02:

// function readMore() {
//     document.getElementById("more").style.display = "inline";
// }

// Question 03:

// let currentRow = null;

// function addStudent() {
//   let name = document.getElementById("name").value;
//   let age = document.getElementById("age").value;
//   let studentClass = document.getElementById("class").value;

//   let table = document.getElementById("studentTable");

//   let row = table.insertRow();

//   row.insertCell(0).innerHTML = name;
//   row.insertCell(1).innerHTML = age;
//   row.insertCell(2).innerHTML = studentClass;

//   row.insertCell(3).innerHTML = `<button onclick="editRow(this)">Edit</button>
//   <button onclick="deleteRow(this)">Delete</button>`;

//   document.getElementById("name").value = "";
//   document.getElementById("age").value = "";
//   document.getElementById("class").value = "";
// }

// function deleteRow(button) {
//   button.parentNode.parentNode.remove();
// }

// function editRow(button) {
//   currentRow = button.parentNode.parentNode;

//   document.getElementById("editName").value = currentRow.cells[0].innerHTML;

//   document.getElementById("editAge").value = currentRow.cells[1].innerHTML;

//   document.getElementById("editClass").value = currentRow.cells[2].innerHTML;

//   document.getElementById("editForm").style.display = "block";
// }

// function updateStudent() {
//   currentRow.cells[0].innerHTML = document.getElementById("editName").value;

//   currentRow.cells[1].innerHTML = document.getElementById("editAge").value;

//   currentRow.cells[2].innerHTML = document.getElementById("editClass").value;

//   document.getElementById("editForm").style.display = "none";
// }
