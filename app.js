// ================================
// REGISTRO DE USUARIO
// ================================

function registrar() {

const nombre = document.getElementById("regNombre").value.trim();
const correo = document.getElementById("regCorreo").value.trim();
const password = document.getElementById("regPassword").value.trim();
const mensaje = document.getElementById("mensajeRegistro");

if(!nombre || !correo || !password){

mensaje.innerText = "Completa todos los campos";
mensaje.style.color = "red";
return;

}

fetch("http://localhost:8080/usuarios", {

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
nombre:nombre,
correo:correo,
password:password
})

})
.then(res => {

if(!res.ok){
throw new Error("Error en el servidor");
}

return res.text();

})
.then(data => {

console.log("RESPUESTA:", data);

mensaje.innerText = data;
mensaje.style.color = "green";

document.getElementById("regNombre").value="";
document.getElementById("regCorreo").value="";
document.getElementById("regPassword").value="";

})
.catch(err => {

console.error(err);

mensaje.innerText = "Error al registrar usuario";
mensaje.style.color = "red";

});

}


// ================================
// LOGIN
// ================================

function login(){

const correo = document.getElementById("loginCorreo").value.trim();
const password = document.getElementById("loginPassword").value.trim();

fetch("http://localhost:8080/auth/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
correo:correo,
password:password
})

})
.then(async res => {

const data = await res.json();

if(!res.ok){
throw new Error(data);
}

return data;

})
.then(data => {

console.log("LOGIN OK:", data);

localStorage.setItem("usuarioCorreo",correo);

alert("Login exitoso ✅");

window.location.href="../index.html";

})
.catch(err => {

console.error("LOGIN ERROR:", err);

alert("Error: " + err.message);

});

}


// ================================
// MODAL CURSOS TIPO APOYOS
// ================================

function abrirCursoModal(curso){

    const modal = document.getElementById("cursoModal");
    const titulo = document.getElementById("cursoTitulo");

    titulo.innerText = curso;

    modal.style.display = "flex";

    localStorage.setItem("cursoSeleccionado", curso);
}

function cerrarCursoModal(){
    const modal = document.getElementById("cursoModal");
    const form = document.getElementById("formCurso");
    const opciones = document.getElementById("cursoOpciones");

    modal.style.display = "none";
    form.style.display = "none";
    opciones.style.display = "block";
}

function mostrarFormularioCurso(){
    document.getElementById("cursoOpciones").style.display = "none";
    document.getElementById("formCurso").style.display = "block";
}


// FORMULARIO
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("formApoyo");

    if(!form) return;

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const nombre = document.getElementById("nombreApoyo").value.trim();
        const edad = document.getElementById("edadApoyo").value.trim();
        const nivel = document.getElementById("nivelApoyo").value;
        const materia = document.getElementById("materiaApoyo").value.trim();
        const abandono = document.getElementById("abandonoApoyo").checked;
        const tipo = localStorage.getItem("tipoApoyo");

        let valido = true;

        if(!nombre){
            document.getElementById("errNombre").style.display = "block";
            valido = false;
        }

        if(!edad){
            document.getElementById("errEdad").style.display = "block";
            valido = false;
        }

        if(!nivel){
            document.getElementById("errNivel").style.display = "block";
            valido = false;
        }

        if(!valido) return;

        fetch("http://localhost:8080/apoyo",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre: nombre,
                edad: edad,
                nivel: nivel,
                materia: materia,
                abandono: abandono,
                tipo: tipo
            })
        })
        .then(res => res.text())
        .then(data => {

            alert("Solicitud enviada correctamente ✅");

            form.reset();
            cerrarApoyoModal();

        })
        .catch(err => {
            console.error(err);
            alert("Error al enviar ❌");
        });

    });

});


function abrirApoyoModal(tipo){
    document.getElementById("apoyoTitulo").innerText = tipo;
    document.getElementById("apoyoModal").style.display = "flex";
    localStorage.setItem("tipoApoyo", tipo);
}

function cerrarApoyoModal(){
    document.getElementById("apoyoModal").style.display = "none";
    document.getElementById("formApoyo").reset();
}

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("formApoyo");

    form.addEventListener("submit", function(e){
        e.preventDefault();

        const nombre = document.getElementById("nombreApoyo").value;
        const edad = document.getElementById("edadApoyo").value;
        const nivel = document.getElementById("nivelApoyo").value;
        const materia = document.getElementById("materiaApoyo").value;
        const abandono = document.getElementById("abandonoApoyo").checked;
        const tipo = localStorage.getItem("tipoApoyo");

        let valido = true;

        if(!nombre){
            document.getElementById("errNombre").style.display = "block";
            valido = false;
        }

        if(!edad){
            document.getElementById("errEdad").style.display = "block";
            valido = false;
        }

        if(!nivel){
            document.getElementById("errNivel").style.display = "block";
            valido = false;
        }

        if(!valido) return;

        fetch("http://localhost:8080/apoyo",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre,
                edad,
                nivel,
                materia,
                abandono,
                tipo
            })
        })
        .then(res => res.text())
        .then(data => {
            alert("Solicitud enviada correctamente ✅");
            cerrarApoyoModal();
        })
        .catch(err => {
            alert("Error al enviar");
        });

    });

});

// ================================
// CENTROS EDUCATIVOS MODAL
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const botones = document.querySelectorAll(".btn-card[data-tipo]");
    const modal = document.getElementById("modalCursos");
    const titulo = document.getElementById("tituloCursos");
    const lista = document.getElementById("listaCursos");

    const cursos = {
        biblioteca:["Lectura guiada","Apoyo escolar","Club de lectura"],
        digital:["Computación básica","Internet seguro","Programación básica"],
        escuela:["Educación primaria","Deportes","Arte y cultura"],
        talleres:["Matemáticas","Lectura","Escritura"],
        idiomas:["Inglés básico","Inglés intermedio","Conversación"],
        alfabetizacion:["Aprender a leer","Aprender a escribir","Educación para adultos"],
        universidades:["Ingeniería","Administración","TI"],
        online:["Programación","Diseño gráfico","Marketing digital"],
        certificados:["Excel profesional","Google IT","Data básica"]
    };

    botones.forEach(boton => {

        boton.addEventListener("click", () => {

            const tipo = boton.dataset.tipo;

            if(!cursos[tipo]) return;

            titulo.innerText = tipo.toUpperCase();
            lista.innerHTML = "";

            cursos[tipo].forEach(curso => {
                const li = document.createElement("li");
                li.textContent = curso;
                lista.appendChild(li);
            });

            modal.style.display = "flex";

        });

    });

});

function cerrarModal(){
    document.getElementById("modalCursos").style.display="none";
}

// ================================
// DONACIONES (MODAL + FORMULARIOS)
// ================================

document.addEventListener("DOMContentLoaded", () => {

    // 🔥 ABRIR MODAL DESDE CARDS
    const botonesDonacion = document.querySelectorAll(".btn-card[data-type]");
    const modalDonacion = document.getElementById("donationModal");
    const tituloDonacion = document.getElementById("modalTitle");

    botonesDonacion.forEach(btn => {

        btn.addEventListener("click", () => {

            const tipo = btn.getAttribute("data-type");

            tituloDonacion.innerText = tipo;

            modalDonacion.style.display = "flex";

        });

    });

    // 🔥 BOTÓN CERRAR
    const btnCerrar = document.getElementById("closeModal");

    if(btnCerrar){
        btnCerrar.addEventListener("click", cerrarModalDonacion);
    }

});


// ================================
// MOSTRAR FORMULARIOS
// ================================

function showForm(tipo){

    document.getElementById("selectionButtons").style.display = "none";

    if(tipo === "inscribir"){
        document.getElementById("formInscribir").style.display = "block";
        document.getElementById("formDonar").style.display = "none";
        document.getElementById("formDonarDinero").style.display = "none";
    }

    if(tipo === "donar"){
        document.getElementById("formDonar").style.display = "block";
        document.getElementById("formInscribir").style.display = "none";
        document.getElementById("formDonarDinero").style.display = "none";
    }

}


// ================================
// CERRAR MODAL DONACIONES
// ================================

function cerrarModalDonacion(){

    document.getElementById("donationModal").style.display = "none";

    document.getElementById("selectionButtons").style.display = "block";

    document.getElementById("formInscribir").style.display = "none";
    document.getElementById("formDonar").style.display = "none";
    document.getElementById("formDonarDinero").style.display = "none";

    document.getElementById("formInscribir").reset();
    document.getElementById("formDonar").reset();
    document.getElementById("formDonarDinero").reset();
}


// ================================
// ENVIAR SOLICITUD APOYO (DONACIONES)
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const formApoyoDonacion = document.getElementById("formInscribir");

    if(!formApoyoDonacion) return;

    formApoyoDonacion.addEventListener("submit", function(e){

        e.preventDefault();

        const nombre = document.getElementById("nameInscribir").value;
        const correo = document.getElementById("emailInscribir").value;
        const motivo = document.getElementById("reasonInscribir").value;
        const tipo = document.getElementById("modalTitle").innerText;

        fetch("http://localhost:8080/donaciones/apoyo",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre,
                correo,
                motivo,
                tipo
            })
        })
        .then(res => res.text())
        .then(data => {
            alert("Solicitud enviada ✅");
            cerrarModalDonacion();
        })
        .catch(err => {
            console.error(err);
            alert("Error");
        });

    });

});


// ================================
// ENVIAR DONACIÓN
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const formDonar = document.getElementById("formDonar");

    if(!formDonar) return;

    formDonar.addEventListener("submit", function(e){

        e.preventDefault();

        const nombre = document.getElementById("nameDonar").value;
        const correo = document.getElementById("emailDonar").value;
        const tipoDonacion = document.getElementById("itemDonar").value;
        const categoria = document.getElementById("modalTitle").innerText;

        fetch("http://localhost:8080/donaciones/donar",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre,
                correo,
                tipoDonacion,
                categoria
            })
        })
        .then(res => res.text())
        .then(data => {
            alert("Donación registrada 🎁");
            cerrarModalDonacion();
        })
        .catch(err => {
            console.error(err);
            alert("Error");
        });

    });

});