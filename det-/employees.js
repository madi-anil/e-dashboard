import { getEmployees } from "../api.js";
import { state } from "../state.js";

export async function employeesView() {

    document.getElementById("app").innerHTML =
        "<p>Loading employees...</p>";

    state.employees = await getEmployees();

    document.getElementById("app").innerHTML = `
        <h2>Po-Employees </h2>

        <ul>
            ${state.employees.map(employee => `
                <li>
                    ${employee.firstName}
                    ${employee.lastName}
                </li>
            `).join("")}
        </ul>
    `;
}