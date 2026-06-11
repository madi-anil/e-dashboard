import { state } from "../state.js";

export function detailsView() {

    const employee = state.employees[0];

    if (!employee) {
        document.getElementById("app").innerHTML = `
            <h2>Employee Details</h2>
            <p>No employee data available.</p>
        `;
        return;
    }

    document.getElementById("app").innerHTML = `
        <h2>Employee Details</h2>

        <div class="employee">
            <p><strong>Name:</strong> ${employee.name}</p>
            <p><strong>Email:</strong> ${employee.email}</p>
            <p><strong>Department:</strong> ${employee.department}</p>
            <p><strong>Phone:</strong> ${employee.phone}</p>
            <p><strong>Status:</strong> ${employee.status}</p>
        </div>

        <button onclick="navigate('/employees')">
            Back to Employees
        </button>
    `;
}