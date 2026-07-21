document.getElementById("addWorkButton").addEventListener("click", agregarTrabajo);

function agregarTrabajo() {
    const trabajo = prompt("Introduce el nombre del trabajo realizado:");
    const enlace = prompt("Introduce el enlace del trabajo:");

    if (trabajo && enlace) {
        const workList = document.getElementById("workList");
        const newWorkItem = document.createElement("div");
        newWorkItem.classList.add("work-item");

        // Crea un enlace en el nuevo elemento
        newWorkItem.innerHTML = `<a href="${enlace}" target="_blank">${trabajo}</a>`;
        workList.appendChild(newWorkItem);
    } else {
        alert("Por favor, introduce un nombre y un enlace válidos para el trabajo.");
    }
}

document.getElementById("editAboutButton").addEventListener("click", function() {
    const nuevaInfo = prompt("Introduce nueva información sobre ti:");
    if (nuevaInfo) {
        document.getElementById("aboutText").textContent = nuevaInfo;
    }
});

document.getElementById("editContactButton").addEventListener("click", function() {
    const nuevoEmail = prompt("Introduce tu nuevo email:");
    if (nuevoEmail) {
        document.getElementById("contactText").textContent = `Email: ${nuevoEmail}`;
    }
});



