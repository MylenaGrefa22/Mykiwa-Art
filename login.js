document.addEventListener("DOMContentLoaded", () => {

    // Claves para guardar usuarios registrados y la sesión actual en el navegador
    const USERS_KEY = "mykiwa_usuarios";
    const SESSION_KEY = "mykiwa_sesion";

    // Referencias a los elementos HTML
    const tabLogin = document.getElementById("tabLogin");
    const tabRegister = document.getElementById("tabRegister");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const loggedBox = document.getElementById("loggedBox");
    const tabsContainer = document.querySelector(".login-tabs");

    // 1. Cambiar entre la pestaña INGRESAR y CREAR CUENTA
    tabLogin.addEventListener("click", () => {
        tabLogin.classList.add("active");
        tabRegister.classList.remove("active");
        loginForm.classList.remove("hidden"); // Muestra formulario de ingreso
        registerForm.classList.add("hidden"); // Oculta formulario de registro
    });

    tabRegister.addEventListener("click", () => {
        tabRegister.classList.add("active");
        tabLogin.classList.remove("active");
        registerForm.classList.remove("hidden"); // Muestra formulario de registro
        loginForm.classList.add("hidden"); // Oculta formulario de ingreso
    });

    // 2. Ojito para mostrar u ocultar la contraseña
    document.querySelectorAll(".toggle-pass").forEach(icon => {
        icon.addEventListener("click", () => {
            const input = document.getElementById(icon.dataset.target); // Busca el input conectado
            if (input.type === "password") {
                input.type = "text"; // Muestra las letras
                icon.classList.replace("fa-eye", "fa-eye-slash");
            } else {
                input.type = "password"; // Vuelve a poner puntitos
                icon.classList.replace("fa-eye-slash", "fa-eye");
            }
        });
    });

    // Función para mostrar la vista de bienvenida si ya hay sesión iniciada
    function verificarSesion() {
        const sesion = JSON.parse(localStorage.getItem(SESSION_KEY));
        if (sesion) {
            tabsContainer.classList.add("hidden");
            loginForm.classList.add("hidden");
            registerForm.classList.add("hidden");
            loggedBox.classList.remove("hidden");

            document.getElementById("welcomeText").textContent = `¡Hola, ${sesion.nombre}!`;
            document.getElementById("loggedEmail").textContent = sesion.email;
        } else {
            tabsContainer.classList.remove("hidden");
            loggedBox.classList.add("hidden");
            tabLogin.click(); // Vuelve a mostrar la pestaña Ingresar
        }
    }

    // 3. Registrar una cuenta nueva
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita recargar la página

        const nombre = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const pass = document.getElementById("regPass").value;
        const msg = document.getElementById("regMsg");

        const usuarios = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

        // Revisa si ese correo ya fue registrado antes
        if (usuarios.some(u => u.email === email)) {
            msg.textContent = "Este correo ya está registrado.";
            msg.className = "auth-msg error";
            return;
        }

        // Guarda el usuario nuevo y abre su sesión de una vez
        const nuevoUsuario = { nombre, email, pass };
        usuarios.push(nuevoUsuario);
        localStorage.setItem(USERS_KEY, JSON.stringify(usuarios));
        localStorage.setItem(SESSION_KEY, JSON.stringify({ nombre, email }));

        msg.textContent = "¡Cuenta creada! Entrando...";
        msg.className = "auth-msg ok";
        setTimeout(verificarSesion, 600);
    });

    // 4. Iniciar sesión con una cuenta existente
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const pass = document.getElementById("loginPass").value;
        const msg = document.getElementById("loginMsg");

        const usuarios = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
        const encontrado = usuarios.find(u => u.email === email && u.pass === pass);

        if (!encontrado) {
            msg.textContent = "Correo o contraseña incorrectos.";
            msg.className = "auth-msg error";
            return;
        }

        // Guarda la sesión iniciada
        localStorage.setItem(SESSION_KEY, JSON.stringify({
            nombre: encontrado.nombre,
            email: encontrado.email
        }));

        msg.textContent = "¡Bienvenido/a!";
        msg.className = "auth-msg ok";
        setTimeout(verificarSesion, 500);
    });

    // 5. Cerrar sesión
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem(SESSION_KEY);
        verificarSesion();
    });

    // Revisa al cargar la página si ya había alguien logueado
    verificarSesion();
});