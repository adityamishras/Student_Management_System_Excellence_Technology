let submit = document.querySelector("#submit-btn");

submit.addEventListener("click", (e) => {
 e.preventDefault();
 let fullName = document.querySelector("#student-name").value;
 let email = document.querySelector("#student-email").value;
 let course = document.querySelector("#student-course").value;
 let studentTableBody = document.getElementById("student-table-body");
 studentTableBody.innerHTML += `
<tr>
  <td><strong>${fullName}</strong></td>
  <td>${email}</td>
  <td>${course}</td>
  <td>
    <div class="action-group">
      <button class="btn-icon edit" onclick="editStudent('${email}')" title="Edit Student">
        <i class="fas fa-pencil-alt"></i>
      </button>
      <button class="btn-icon share" onclick="shareStudent('${email}')" title="Share Student">
        <i class="fas fa-share-alt"></i>
      </button>
      <button class="btn-icon delete" onclick="deleteStudent('${email}')" title="Delete Student">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  </td>
</tr>
 `;
 let studentCount = document.getElementById("student-count");
 studentCount.innerText = studentTableBody.querySelectorAll("tr").length;

});
function deleteStudent(email) {
 let row = document.querySelectorAll("#student-table-body tr");
 row.forEach((row) => {
  let rowEmail = row.children[1].innerText;
  if (rowEmail === email) {
   row.remove()
  }
 })
 // update student count
 let studentTableBody = document.getElementById("student-table-body");
 let studentCount = document.getElementById("student-count");
 studentCount.innerText = studentTableBody.querySelectorAll("tr").length;
}