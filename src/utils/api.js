export const fetchDashboardTemplates = () => {
    return fetch(`127.0.0.1:3000/dashboard/rest/dashboard_templates/`, {
        method: "GET",
    })
        .then((response) => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error(response)
            }
        })
}


export const createDashboard = (dashboard, widgets) => {
    return fetch("dashboard/rest/dashboard", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            dashboard,
            widgets,
        }),
    })
        .then(response => {
            if (response.ok) {
                return response.json()
            } else {
                throw new Error(response);
            }
        })
}
