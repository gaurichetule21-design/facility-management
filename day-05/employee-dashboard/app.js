
const API_URL = "http://localhost:3000/api/employees";

let employees = [];

const table = document.getElementById("employeeTable");
const form = document.getElementById("employeeForm");
const formSection = document.getElementById("employeeFormSection");

async function loadEmployees() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load employees");
        }

        employees = await response.json();
        renderEmployees();
        updateStats();

    } catch (error) {
        showMessage(error.message);
    }
}

function renderEmployees() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const department = document.getElementById("departmentFilter").value;
    const sortBy = document.getElementById("sortSelect").value;

    let filtered = employees.filter(emp => {
        const matchesSearch =
            emp.name.toLowerCase().includes(search) ||
            emp.email.toLowerCase().includes(search);

        const matchesDepartment =
            !department || emp.department === department;

        return matchesSearch && matchesDepartment;
    });

    filtered.sort((a, b) => {
        if (sortBy === "salary") {
            return a.salary - b.salary;
        }

        return a.name.localeCompare(b.name);
    });

    table.innerHTML = "";

    if (filtered.length === 0) {
        table.innerHTML =
            '<tr><td colspan="7">No employees found.</td></tr>';
        return;
    }

    filtered.forEach(emp => {
        const row = document.createElement("tr");

        const values = [
            emp.id, emp.name, emp.email,
            emp.department, emp.position,
            `₹${emp.salary.toLocaleString("en-IN")}`
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const detailsBtn = document.createElement("button");
        detailsBtn.textContent = "Details";
        detailsBtn.className = "action-btn";
        detailsBtn.onclick = () => showDetails(emp.id);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "action-btn";
        editBtn.onclick = () => editEmployee(emp.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "action-btn delete-btn";
        deleteBtn.onclick = () => deleteEmployee(emp.id);

        actions.append(detailsBtn, editBtn, deleteBtn);
        row.appendChild(actions);
        table.appendChild(row);
    });
}

function updateStats() {
    document.getElementById("totalEmployees").textContent =
        employees.length;

    document.getElementById("totalDepartments").textContent =
        new Set(employees.map(emp => emp.department)).size;
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}

function showDetails(id) {
    const emp = employees.find(item => item.id === id);

    if (emp) {
        alert(
            `Name: ${emp.name}\n` +
            `Email: ${emp.email}\n` +
            `Department: ${emp.department}\n` +
            `Position: ${emp.position}\n` +
            `Salary: ₹${emp.salary}`
        );
    }
}

function editEmployee(id) {
    const emp = employees.find(item => item.id === id);

    if (!emp) return;

    document.getElementById("employeeId").value = emp.id;
    document.getElementById("name").value = emp.name;
    document.getElementById("email").value = emp.email;
    document.getElementById("department").value = emp.department;
    document.getElementById("position").value = emp.position;
    document.getElementById("salary").value = emp.salary;

    document.getElementById("formTitle").textContent = "Edit Employee";
    formSection.classList.remove("hidden");
}

async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        showMessage("Employee deleted successfully!");
        await loadEmployees();

    } catch (error) {
        showMessage(error.message);
    }
}

document.getElementById("addEmployeeBtn").onclick = () => {
    form.reset();
    document.getElementById("employeeId").value = "";
    document.getElementById("formTitle").textContent = "Add Employee";
    formSection.classList.remove("hidden");
};

document.getElementById("cancelBtn").onclick = () => {
    formSection.classList.add("hidden");
    form.reset();
};

form.addEventListener("submit", async event => {
    event.preventDefault();

    const id = document.getElementById("employeeId").value;

    const employee = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value,
        position: document.getElementById("position").value.trim(),
        salary: Number(document.getElementById("salary").value)
    };

    const method = id ? "PUT" : "POST";
    const url = id ? `${API_URL}/${id}` : API_URL;

    try {
        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(employee)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        showMessage(
            id ? "Employee updated successfully!" :
                "Employee added successfully!"
        );

        form.reset();
        formSection.classList.add("hidden");

        await loadEmployees();

    } catch (error) {
        showMessage(error.message);
    }
});

document.getElementById("searchInput")
    .addEventListener("input", renderEmployees);

document.getElementById("departmentFilter")
    .addEventListener("change", renderEmployees);

document.getElementById("sortSelect")
    .addEventListener("change", renderEmployees);

// Load employees when the page starts
loadEmployees();
