// Este código revisa los datos que escribe
// el usuario para comprobar si puede entrar a su cuenta.
// se utiliza para buscar los usuarios guardados
// y verificar que el número de control y la contraseña
// coincidan antes de permitir el acceso.
const formularioLogin = document.getElementById("loginForm");
// Holaaaa

formularioLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;

  
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );

    if (usuarioEncontrado) {
        alert("¡Bienvenido," + usuarioEncontrado.nombre + "!");

        window.location.href = "inicio.html";
    } else {
        alert("Número de control o contraseña incorrectos.");
    }
});
