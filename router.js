export async function router(path){

    if(path === "/"){

        const module =
        await import(
            "./det-/dashboard.js"
        );

        module.dashboardView();
    }

    else if(
        path === "/employees"
    ){

        const module =
        await import(
            "./det-/employees.js"
        );

        module.employeesView();
    }

    else{

        document.getElementById("app").innerHTML = `
            <h2>Page Not Found</h2>
        `;
    }

}