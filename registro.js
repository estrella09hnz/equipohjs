const formularioRegistro = document.getElementById("registroForm");

formularioRegistro.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellidoP = document.getElementById("apellidoP").value.trim();
    const apellidoM = document.getElementById("apellidoM").value.trim();
    const control = document.getElementById("control").value.trim();
    const semestre = document.getElementById("semestre").value;
    const especialidad = document.getElementById("especialidad").value.trim();
    const turno = document.getElementById("turno").value;
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;

    if (password !== confirmar) {
        alert("Passwords do not match.");
        return;
    }

    if (password.length < 8) {
        alert("The password must contain at least 8 characters.");
        return;
    }

    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    const existe = usuarios.some(usuario =>
        usuario.control === control
    );

    if (existe) {
        alert("This student ID is already registered.");
        return;
    }

    const nuevoUsuario = {
        nombre: nombre,
        apellidoP: apellidoP,
        apellidoM: apellidoM,
        control: control,
        semestre: semestre,
        especialidad: especialidad,
        turno: turno,
        password: password
    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Registration completed successfully!");

    window.location.href = "login.html";
});