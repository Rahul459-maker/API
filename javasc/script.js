document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("loader");
    const table = document.getElementById("userTable");
    const tableBody = document.getElementById("tableBody");
    const errorMessage = document.getElementById("errorMessage");

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch data. Status: " + response.status);
            }
            return response.json();
        })
        .then(data => {

            loader.style.display = "none";

            data.forEach(user => {
                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.username}</td>
                    <td>${user.email}</td>
                    <td>${user.phone}</td>
                    <td>${user.website}</td>
                    <td>${user.company.name}</td>
                    <td>${user.address.city}</td>
                `;

                tableBody.appendChild(row);
            });

            table.classList.remove("d-none");
        })
        .catch(error => {

            loader.style.display = "none";

            errorMessage.classList.remove("d-none");
            errorMessage.textContent = "Error: " + error.message;
        });

});