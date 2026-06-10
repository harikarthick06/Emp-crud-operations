const employeeForm = document.getElementById("employeeForm");
const employeeTableBody = document.getElementById("employeeTableBody");
const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");

let employeeList = JSON.parse(localStorage.getItem("employeePayrollList")) || [];
let editIndex = null;

employeeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const employee = {
        name: document.getElementById("name").value,
        gender: getSelectedGender(),
        department: getSelectedDepartments(),
        salary: document.getElementById("salary").value,
        startDate: document.getElementById("startDate").value,
        notes: document.getElementById("notes").value
    };

    if (editIndex === null) {
        employeeList.push(employee);
        alert("Employee added successfully!");
    } else {
        employeeList[editIndex] = employee;
        editIndex = null;
        submitBtn.textContent = "Save";
        formTitle.textContent = "Add Employee Payroll";
        alert("Employee updated successfully!");
    }

    localStorage.setItem("employeePayrollList", JSON.stringify(employeeList));

    employeeForm.reset();
    displayEmployees();
});

function displayEmployees() {
    employeeTableBody.innerHTML = "";

    if (employeeList.length === 0) {
        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="8">No employee data found</td>
            </tr>
        `;
        return;
    }

    employeeList.forEach(function(employee, index) {
        employeeTableBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${employee.name}</td>
                <td>${employee.gender}</td>
                <td>${employee.department.join(", ")}</td>
                <td>₹${employee.salary}</td>
                <td>${employee.startDate}</td>
                <td>${employee.notes}</td>
                <td>
                    <button class="edit-btn" onclick="editEmployee(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteEmployee(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function editEmployee(index) {
    const employee = employeeList[index];

    document.getElementById("name").value = employee.name;
    document.getElementById("salary").value = employee.salary;
    document.getElementById("startDate").value = employee.startDate;
    document.getElementById("notes").value = employee.notes;

    setSelectedGender(employee.gender);
    setSelectedDepartments(employee.department);

    editIndex = index;
    submitBtn.textContent = "Update";
    formTitle.textContent = "Update Employee Payroll";
}

function deleteEmployee(index) {
    const confirmDelete = confirm("Are you sure you want to delete this employee?");

    if (confirmDelete) {
        employeeList.splice(index, 1);
        localStorage.setItem("employeePayrollList", JSON.stringify(employeeList));
        displayEmployees();
        alert("Employee deleted successfully!");
    }
}

function getSelectedGender() {
    const genderList = document.getElementsByName("gender");

    for (let gender of genderList) {
        if (gender.checked) {
            return gender.value;
        }
    }

    return "";
}

function setSelectedGender(genderValue) {
    const genderList = document.getElementsByName("gender");

    genderList.forEach(function(gender) {
        gender.checked = gender.value === genderValue;
    });
}

function getSelectedDepartments() {
    const departmentList = document.getElementsByName("department");
    const selectedDepartments = [];

    departmentList.forEach(function(department) {
        if (department.checked) {
            selectedDepartments.push(department.value);
        }
    });

    return selectedDepartments;
}

function setSelectedDepartments(departments) {
    const departmentList = document.getElementsByName("department");

    departmentList.forEach(function(department) {
        department.checked = departments.includes(department.value);
    });
}

function validateForm() {
    clearErrors();

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const gender = getSelectedGender();
    const department = getSelectedDepartments();
    const salary = document.getElementById("salary").value;
    const startDate = document.getElementById("startDate").value;

    const nameRegex = /^[A-Z][a-zA-Z\s]{2,}$/;

    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required";
        isValid = false;
    } else if (!nameRegex.test(name)) {
        document.getElementById("nameError").textContent =
            "Name must start with capital letter and minimum 3 characters";
        isValid = false;
    }

    if (gender === "") {
        document.getElementById("genderError").textContent = "Please select gender";
        isValid = false;
    }

    if (department.length === 0) {
        document.getElementById("departmentError").textContent =
            "Please select at least one department";
        isValid = false;
    }

    if (salary === "") {
        document.getElementById("salaryError").textContent = "Salary is required";
        isValid = false;
    } else if (salary <= 0) {
        document.getElementById("salaryError").textContent =
            "Salary must be greater than 0";
        isValid = false;
    }

    if (startDate === "") {
        document.getElementById("dateError").textContent = "Start date is required";
        isValid = false;
    } else {
        const selectedDate = new Date(startDate);
        const today = new Date();

        if (selectedDate > today) {
            document.getElementById("dateError").textContent =
                "Start date cannot be future date";
            isValid = false;
        }
    }

    return isValid;
}

function clearErrors() {
    document.getElementById("nameError").textContent = "";
    document.getElementById("genderError").textContent = "";
    document.getElementById("departmentError").textContent = "";
    document.getElementById("salaryError").textContent = "";
    document.getElementById("dateError").textContent = "";
}

displayEmployees();