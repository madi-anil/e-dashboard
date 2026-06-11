import { state } from "../state.js";

export function dashboardView() {

    document.getElementById("app").innerHTML = `
        <h2>Employee Dashboard</h2>

        <div class="card">
            <h3>Total Employees</h3>
            <p>${state.employees.length}</p>
        </div>

        <button onclick="navigate('/employees')">
            View Employees
        </button>
    `;
}