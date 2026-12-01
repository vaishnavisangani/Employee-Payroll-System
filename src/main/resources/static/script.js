
const API_URL = "/employees";

// 1. Load Employees
function loadEmployees() {

    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to load employees");
            }
            return response.json();
        })
        .then(employees => {

            const table = document.getElementById("employeeTable");
            table.innerHTML = "";

            // Total Employees
            document.getElementById("totalEmployees").textContent =
                employees.length;

            // Highest Salary
            const highestSalary = employees.length > 0
                ? Math.max(...employees.map(employee =>
                    Number(employee.netSalary ?? employee.salary)))
                : 0;

            document.getElementById("highestSalary").textContent =
                "₹" + highestSalary.toLocaleString("en-IN");

            // Average Salary
            const totalSalary = employees.reduce(
                (total, employee) =>
                    total + Number(employee.netSalary ?? employee.salary), 0
            );

            const averageSalary = employees.length > 0
                ? totalSalary / employees.length
                : 0;

            document.getElementById("averageSalary").textContent =
                "₹" + Math.round(averageSalary).toLocaleString("en-IN");

            // Unique Departments
            const departments = [
                ...new Set(
                    employees.map(employee =>
                        (employee.department || "").trim().toLowerCase()
                    )
                )
            ];

            document.getElementById("departmentSummary").textContent =
                departments.filter(department => department !== "").length;

            // Display Employees with Profile Photos
            employees.forEach(employee => {

                const photoHTML = employee.photo
                    ? `<img src="${employee.photo}"
                            alt="Employee Photo"
                            style="width:40px;height:40px;
                            border-radius:50%;object-fit:cover;">`
                    : `<span style="width:40px;height:40px;
                            border-radius:50%;background:#eee;
                            display:flex;align-items:center;
                            justify-content:center;">👤</span>`;

                const row = `
                    <tr>
                        <td>${employee.id}</td>
                        <td>
                            <div style="display:flex;align-items:center;gap:10px;">
                                ${photoHTML}
                                <span class="employee-name"
                                      onclick="viewEmployee(${employee.id})">
                                    ${employee.name}
                                </span>
                            </div>
                        </td>
                        <td>${employee.email}</td>
                        <td>
                            ₹${Number(employee.netSalary ?? employee.salary)
                    .toLocaleString("en-IN")}
                        </td>
                        <td>${employee.department || ""}</td>
                        <td>
                            <button onclick="editEmployee(${employee.id})">
                                Edit
                            </button>
                            <button onclick="deleteEmployee(${employee.id})">
                                Delete
                            </button>
                        </td>
                        <td>
                            <button onclick="downloadSalarySlip(${employee.id})">
                                📄 Download PDF
                            </button>
                        </td>
                    </tr>
                `;

                table.innerHTML += row;
            });

            // Department-wise Summary
            const departmentCounts = {};

            employees.forEach(employee => {

                const department = (employee.department || "").trim();

                if (department) {
                    departmentCounts[department] =
                        (departmentCounts[department] || 0) + 1;
                }
            });

            const departmentTable =
                document.getElementById("departmentTable");

            departmentTable.innerHTML = "";

            Object.entries(departmentCounts).forEach(([department, count]) => {

                const row = `
                    <tr>
                        <td>${department}</td>
                        <td>${count}</td>
                    </tr>
                `;

                departmentTable.innerHTML += row;
            });

            searchEmployees();
        })
        .catch(error => console.error("Error:", error));
}


// 2. Search Employees
function searchEmployees() {

    const searchText = document.getElementById("searchEmployee")
        .value.toLowerCase().trim();

    const rows = document.querySelectorAll("#employeeTable tr");

    rows.forEach(row => {

        const name = row.cells[1].textContent.toLowerCase();
        const department = row.cells[4].textContent.toLowerCase();

        row.style.display =
            name.includes(searchText) || department.includes(searchText)
                ? ""
                : "none";
    });
}

document.getElementById("searchEmployee")
    .addEventListener("input", searchEmployees);


// 3. Add Employee
document.getElementById("employeeForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const fileInput = document.getElementById("photo");
        const file = fileInput.files[0];

        // Check photo size (maximum 2 MB)
        if (file && file.size > 2 * 1024 * 1024) {
            alert("Photo size should be less than 2 MB!");
            return;
        }

        function saveEmployee(photoData) {

            const employee = {
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                salary: Number(document.getElementById("salary").value),
                allowances: Number(document.getElementById("allowances").value),
                deductions: Number(document.getElementById("deductions").value),
                department: document.getElementById("department").value,
                photo: photoData
            };

            fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error("Failed to add employee");
                    }
                    return response.json();
                })
                .then(() => {

                    alert("Employee added successfully!");

                    document.getElementById("employeeForm").reset();

                    calculateNetSalary();
                    loadEmployees();
                })
                .catch(error => {
                    alert("Error adding employee!");
                    console.error(error);
                });
        }

        // Convert photo into Base64
        if (file) {

            const reader = new FileReader();

            reader.onload = function() {
                saveEmployee(reader.result);
            };

            reader.onerror = function() {
                alert("Unable to read photo!");
            };

            reader.readAsDataURL(file);

        } else {
            saveEmployee(null);
        }
    });


// 4. Edit Employee
function editEmployee(id) {

    fetch(`${API_URL}/${id}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Employee not found");
            }
            return response.json();
        })
        .then(employee => {

            document.getElementById("editId").value = employee.id;
            document.getElementById("editName").value = employee.name;
            document.getElementById("editEmail").value = employee.email;
            document.getElementById("editSalary").value = employee.salary;

            document.getElementById("editAllowances").value =
                employee.allowances ?? 0;

            document.getElementById("editDeductions").value =
                employee.deductions ?? 0;

            document.getElementById("editNetSalary").value =
                employee.netSalary ?? employee.salary;

            document.getElementById("editDepartment").value =
                employee.department;

            document.getElementById("editSection").style.display = "block";

            document.getElementById("editSection").scrollIntoView({
                behavior: "smooth"
            });
        })
        .catch(error => {
            alert("Error loading employee details!");
            console.error(error);
        });
}


// 5. Update Employee
document.getElementById("editEmployeeForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const id = document.getElementById("editId").value;

        const updatedEmployee = {
            name: document.getElementById("editName").value,
            email: document.getElementById("editEmail").value,
            salary: Number(document.getElementById("editSalary").value),
            allowances: Number(document.getElementById("editAllowances").value),
            deductions: Number(document.getElementById("editDeductions").value),
            department: document.getElementById("editDepartment").value
        };

        fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedEmployee)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to update employee");
                }
                return response.json();
            })
            .then(() => {

                alert("Employee updated successfully!");

                document.getElementById("editEmployeeForm").reset();
                document.getElementById("editSection").style.display = "none";

                loadEmployees();
            })
            .catch(error => {
                alert("Error updating employee!");
                console.error(error);
            });
    });


// 6. Cancel Editing
function cancelEdit() {

    document.getElementById("editEmployeeForm").reset();
    document.getElementById("editSection").style.display = "none";
}


// 7. Delete Employee
function deleteEmployee(id) {

    if (confirm("Are you sure you want to delete this employee?")) {

        fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to delete employee");
                }
                return response.text();
            })
            .then(() => {
                alert("Employee deleted successfully!");
                loadEmployees();
            })
            .catch(error => {
                alert("Error deleting employee!");
                console.error(error);
            });
    }
}


// 8. View Employee Details
function viewEmployee(id) {

    fetch(`${API_URL}/${id}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Employee not found");
            }
            return response.json();
        })
        .then(employee => {

            document.getElementById("detailId").textContent = employee.id;
            document.getElementById("detailName").textContent = employee.name;
            document.getElementById("detailEmail").textContent = employee.email;

            // Display Employee Photo
            const photo = document.getElementById("detailPhoto");

            if (employee.photo) {
                photo.src = employee.photo;
                photo.style.display = "block";
            } else {
                photo.src = "";
                photo.style.display = "none";
            }

            // Basic Salary
            document.getElementById("detailSalary").textContent =
                "₹" + Number(employee.salary).toLocaleString("en-IN");

            // Allowances
            document.getElementById("detailAllowances").textContent =
                "₹" + Number(employee.allowances ?? 0).toLocaleString("en-IN");

            // Deductions
            document.getElementById("detailDeductions").textContent =
                "₹" + Number(employee.deductions ?? 0).toLocaleString("en-IN");

            // Net Salary
            document.getElementById("detailNetSalary").textContent =
                "₹" + Number(employee.netSalary ?? employee.salary)
                    .toLocaleString("en-IN");

            document.getElementById("detailDepartment").textContent =
                employee.department;

            document.getElementById("employeeDetails").style.display = "block";

            document.getElementById("employeeDetails").scrollIntoView({
                behavior: "smooth"
            });
        })
        .catch(error => {
            alert("Error loading employee details!");
            console.error(error);
        });
}


// 9. Close Employee Details
function closeEmployeeDetails() {
    document.getElementById("employeeDetails").style.display = "none";
}


// 10. Calculate Net Salary - Add Employee
function calculateNetSalary() {

    const basic = Number(document.getElementById("salary").value) || 0;
    const allowances = Number(document.getElementById("allowances").value) || 0;
    const deductions = Number(document.getElementById("deductions").value) || 0;

    document.getElementById("netSalary").value =
        basic + allowances - deductions;
}


// 11. Calculate Net Salary - Edit Employee
function calculateEditNetSalary() {

    const basic = Number(document.getElementById("editSalary").value) || 0;
    const allowances = Number(document.getElementById("editAllowances").value) || 0;
    const deductions = Number(document.getElementById("editDeductions").value) || 0;

    document.getElementById("editNetSalary").value =
        basic + allowances - deductions;
}


// 12. Listen for Salary Changes
["salary", "allowances", "deductions"].forEach(id => {

    document.getElementById(id)
        .addEventListener("input", calculateNetSalary);
});

["editSalary", "editAllowances", "editDeductions"].forEach(id => {

    document.getElementById(id)
        .addEventListener("input", calculateEditNetSalary);
});


// 13. Download Salary Slip PDF
function downloadSalarySlip(id) {

    fetch(`/salary-slip/${id}`)
        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to download salary slip");
            }

            return response.blob();
        })
        .then(blob => {

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `SalarySlip_${id}.pdf`;

            document.body.appendChild(link);
            link.click();

            link.remove();
            window.URL.revokeObjectURL(url);
        })
        .catch(error => {
            alert("Unable to download salary slip. Please try again!");
            console.error(error);
        });
}


// 14. Generate Monthly Payroll
function generateMonthlyPayroll() {

    const month = document.getElementById("payrollMonth").value;
    const year = document.getElementById("payrollYear").value;

    if (!year || year < 2020 || year > 2100) {
        alert("Please enter a valid year!");
        return;
    }

    fetch(`/payroll/generate?month=${encodeURIComponent(month)}&year=${encodeURIComponent(year)}`, {
        method: "POST"
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Payroll generation failed");
            }
            return response.json();
        })
        .then(data => {
            displayPayroll(data);
            alert("Monthly payroll generated successfully!");
        })
        .catch(error => {
            console.error(error);
            alert("Unable to generate payroll. Please try again!");
        });
}


// 15. Display Payroll Records
function displayPayroll(payrollList) {

    const table = document.getElementById("payrollTable");

    table.innerHTML = "";

    payrollList.forEach(payroll => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${payroll.employee.id}</td>
            <td>${payroll.employee.name}</td>
            <td>${payroll.month}</td>
            <td>${payroll.year}</td>
            <td>₹${payroll.basicSalary}</td>
            <td>₹${payroll.allowances}</td>
            <td>₹${payroll.deductions}</td>
            <td>₹${payroll.netSalary}</td>
        `;

        table.appendChild(row);
    });
}


// 16. View Payroll History
function viewPayrollHistory() {

    const month = document.getElementById("payrollMonth").value;
    const year = document.getElementById("payrollYear").value;

    if (!year || year < 2020 || year > 2100) {
        alert("Please enter a valid year!");
        return;
    }

    fetch(`/payroll/history?month=${encodeURIComponent(month)}&year=${encodeURIComponent(year)}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to fetch payroll history");
            }
            return response.json();
        })
        .then(data => {

            displayPayroll(data);

            if (data.length === 0) {
                alert("No payroll records found for this month and year!");
            } else {
                alert("Payroll history loaded successfully!");
            }
        })
        .catch(error => {
            console.error(error);
            alert("Unable to load payroll history!");
        });
}


// 17. Logout
function logout() {

    fetch("/logout", {
        method: "POST"
    }).then(() => {
        window.location.href = "/login?logout";
    });
}


// 18. Load Employees When Page Opens
loadEmployees();

// Export Monthly Payroll to Excel
function exportPayroll() {

    const month = document.getElementById("payrollMonth").value;
    const year = document.getElementById("payrollYear").value;

    if (!year || year < 2020 || year > 2100) {
        alert("Please enter a valid year!");
        return;
    }

    window.location.href =
        `/payroll/export?month=${encodeURIComponent(month)}&year=${encodeURIComponent(year)}`;
}
