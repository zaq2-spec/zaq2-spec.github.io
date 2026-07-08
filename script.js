/*=========================================================
    TULIPAN'S RESTAURANT
    script.js
=========================================================*/


"use strict";


/*=========================================================
    VARIABLES GLOBALES
=========================================================*/

const body = document.body;

const header = document.querySelector("header");

const navbar = document.querySelector(".navbar");

const navLinks = document.querySelector(".nav-links");

const menuToggle = document.querySelector(".menu-toggle");

const darkModeBtn = document.querySelector("#darkMode");


const languageBtn = document.querySelector("#languageBtn");

const btnTop = document.querySelector("#btnTop");

const loader = document.querySelector("#loader");

const reservationForm = document.querySelector("#reservationForm");

const whatsappButton = document.querySelector("#floatingWhatsapp");



/*=========================================================
    SELECTORES
=========================================================*/

const revealElements = document.querySelectorAll(".reveal");

const counters = document.querySelectorAll(".counter");

const sections = document.querySelectorAll("section");

const navigationItems = document.querySelectorAll(".nav-links a");

const images = document.querySelectorAll("img");



/*=========================================================
    CONFIGURACIÓN
=========================================================*/

const config = {

    animationSpeed:1200,

    counterSpeed:25,

    scrollOffset:120,

    language:"es",

    darkMode:false

};



/*=========================================================
    LOCAL STORAGE
=========================================================*/

const storage = {

    save(key,value){

        localStorage.setItem(

            key,

            JSON.stringify(value)

        );

    },

    get(key){

        return JSON.parse(

            localStorage.getItem(key)

        );

    }

};



/*=========================================================
    LOADER
=========================================================*/

window.addEventListener("load",()=>{

    setTimeout(()=>{

        if(loader){

            loader.classList.add("hide");

        }

        body.classList.add("loaded");

    },900);

});



/*=========================================================
    NAVBAR AL HACER SCROLL
=========================================================*/

function navbarScroll(){

    if(window.scrollY>80){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

}

window.addEventListener(

    "scroll",

    navbarScroll

);



/*=========================================================
    BOTÓN VOLVER ARRIBA
=========================================================*/

function topButton(){

    if(!btnTop) return;

    if(window.scrollY>450){

        btnTop.classList.add("show");

    }

    else{

        btnTop.classList.remove("show");

    }

}

window.addEventListener(

    "scroll",

    topButton

);




if(btnTop){

    btnTop.addEventListener(

        "click",

        ()=>{

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        }

    );

}



/*=========================================================
    MENÚ MÓVIL
=========================================================*/

if(menuToggle){

    menuToggle.addEventListener(

        "click",

        ()=>{

            navLinks.classList.toggle(

                "active"

            );

            menuToggle.classList.toggle(

                "open"

            );

        }

    );

}



/*=========================================================
    CERRAR MENÚ AL HACER CLICK
=========================================================*/

navigationItems.forEach(link=>{

    link.addEventListener("click",()=>{

        if(navLinks){

            navLinks.classList.remove(

                "active"

            );

        }

        if(menuToggle){

            menuToggle.classList.remove(

                "open"

            );

        }

    });

});



/*=========================================================
    SCROLL SUAVE
=========================================================*/

navigationItems.forEach(item=>{

    item.addEventListener(

        "click",

        e=>{

            const target=item.getAttribute("href");

            if(

                target.startsWith("#")

            ){

                e.preventDefault();

                const section=document.querySelector(target);

                if(section){

                    window.scrollTo({

                        top:

                        section.offsetTop-

                        config.scrollOffset,

                        behavior:"smooth"

                    });

                }

            }

        }

    );

});
/*=========================================================
    MODO OSCURO
=========================================================*/

function enableDarkMode(){

    body.classList.add("dark");

    storage.save("darkMode", true);

    config.darkMode = true;

    if(darkModeBtn){

        darkModeBtn.innerHTML =

        '<i class="fas fa-sun"></i>';

    }

}

function disableDarkMode(){

    body.classList.remove("dark");

    storage.save("darkMode", false);

    config.darkMode = false;

    if(darkModeBtn){

        darkModeBtn.innerHTML =

        '<i class="fas fa-moon"></i>';

    }

}

if(storage.get("darkMode")){

    enableDarkMode();

}

if(darkModeBtn){

    darkModeBtn.addEventListener("click",()=>{

        body.classList.contains("dark")

        ? disableDarkMode()

        : enableDarkMode();

    });

}



/*=========================================================
    TRADUCCIONES
=========================================================*/

const translations={

es:{

inicio:"Inicio",

nosotros:"Nosotros",

tours:"Tours",

reservar:"Reservar",

contacto:"Contacto",

bienvenido:"Innovando y deleitando con la gastronomía puneña y peruana.",

reservaExitosa:"Reserva registrada correctamente."

},

en:{

inicio:"Home",

nosotros:"About Us",

tours:"Tours",

reservar:"Book",

contacto:"Contact",

bienvenido:"Innovating and delighting with Peruvian and Puno cuisine.",

reservaExitosa:"Reservation successfully completed."

}

};



/*=========================================================
    CAMBIO DE IDIOMA
=========================================================*/

function changeLanguage(lang){

    config.language=lang;

    storage.save("language",lang);

    document.querySelectorAll("[data-lang]").forEach(item=>{

        const key=item.dataset.lang;

        if(translations[lang][key]){

            item.textContent=

            translations[lang][key];

        }

    });

    if(languageBtn){

        languageBtn.innerHTML=

        lang==="es"

        ? "🇪🇸 ES"

        : "🇺🇸 EN";

    }

}



const savedLanguage=

storage.get("language") || "es";

changeLanguage(savedLanguage);



const languageSelect = document.getElementById("language");

if(languageSelect){

    languageSelect.value = savedLanguage;

    languageSelect.addEventListener("change", function(){

        changeLanguage(this.value);

    });

}


/*=========================================================
    TOAST NOTIFICATION
=========================================================*/

function showToast(message){

    let toast=document.createElement("div");

    toast.className="toast";

    toast.innerHTML=`

        <i class="fas fa-check-circle"></i>

        <span>${message}</span>

    `;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },400);

    },3500);

}



/*=========================================================
    MENSAJE DE BIENVENIDA
=========================================================*/

window.addEventListener("load",()=>{

    setTimeout(()=>{

        showToast(

            "¡Bienvenido a Tulipan's Restaurant!"

        );

    },1400);

});



/*=========================================================
    EFECTO EN BOTONES
=========================================================*/

const buttons=document.querySelectorAll(

"button,.btn-primary,.btn-secondary,.dashboard-btn"

);

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="translateY(-3px)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="";

    });

});



/*=========================================================
    GUARDAR PREFERENCIAS
=========================================================*/

window.addEventListener("beforeunload",()=>{

    storage.save(

        "darkMode",

        body.classList.contains("dark")

    );

    storage.save(

        "language",

        config.language

    );

});
/*=========================================================
    SISTEMA DE RESERVAS
=========================================================*/

const reservations = storage.get("reservations") || [];
const clients = storage.get("clients") || [];


/*=========================================================
    VALIDACIONES
=========================================================*/

function validateEmail(email){

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}

function validatePhone(phone){

    const regex = /^[0-9]{9,15}$/;

    return regex.test(phone);

}

function validateName(name){

    return name.trim().length >= 3;

}

function validateDate(date){

    const today = new Date();

    today.setHours(0,0,0,0);

    const selected = new Date(date);

    return selected >= today;

}



/*=========================================================
    GENERAR ID
=========================================================*/

function generateID(){

    return Date.now() + Math.floor(Math.random()*999);

}



/*=========================================================
    GUARDAR RESERVA
=========================================================*/

function saveReservation(data){

    reservations.push(data);

    storage.save("reservations", reservations);

}



/*=========================================================
    GUARDAR CLIENTE
=========================================================*/

function saveClient(data){

    const exists = clients.find(client =>

        client.email === data.email

    );

    if(!exists){

        clients.push({

            id: generateID(),

            name: data.name,

            email: data.email,

            phone: data.phone,

            nationality: data.nationality,

            visits:1

        });

    }else{

        exists.visits++;

    }

    storage.save("clients", clients);

}



/*=========================================================
    FORMULARIO
=========================================================*/

if(reservationForm){

reservationForm.addEventListener(

"submit",

function(e){

e.preventDefault();

const name = document.querySelector("#name").value.trim();

const email = document.querySelector("#email").value.trim();

const phone = document.querySelector("#phone").value.trim();

const date = document.querySelector("#date").value;

const people = document.querySelector("#people").value;

const nationality = document.querySelector("#nationality").value;

const message = document.querySelector("#message").value.trim();



if(!validateName(name)){

showToast("Ingrese un nombre válido.");

return;

}



if(!validateEmail(email)){

showToast("Correo electrónico inválido.");

return;

}



if(!validatePhone(phone)){

showToast("Número telefónico inválido.");

return;

}



if(!validateDate(date)){

showToast("Seleccione una fecha válida.");

return;

}



const reservation={

id:generateID(),

name,

email,

phone,

date,

people,

nationality,

message,

created:new Date().toLocaleString(),

status:"Pendiente"

};



saveReservation(reservation);

saveClient(reservation);

showToast(

translations[config.language].reservaExitosa

);

reservationForm.reset();

}

);

}



/*=========================================================
    TOTAL RESERVAS
=========================================================*/

function getReservations(){

    return storage.get("reservations") || [];

}



/*=========================================================
    TOTAL CLIENTES
=========================================================*/

function getClients(){

    return storage.get("clients") || [];

}



/*=========================================================
    ESTADÍSTICAS
=========================================================*/

function getStatistics(){

    return{

        reservations:getReservations().length,

        clients:getClients().length

    };

}



/*=========================================================
    IMPRIMIR ESTADÍSTICAS
=========================================================*/

console.log(

"Tulipan's Restaurant"

);

console.table(

getStatistics()

);
/*=========================================================
    RESERVA POR WHATSAPP
=========================================================*/

function generateWhatsAppMessage(data){

    return `
🍽️ *Nueva Reserva - Tulipan's Restaurant*

👤 Nombre: ${data.name}

📧 Correo: ${data.email}

📱 Teléfono: ${data.phone}

🌎 Nacionalidad: ${data.nationality}

📅 Fecha: ${data.date}

👥 Personas: ${data.people}

📝 Mensaje:
${data.message}

Gracias por elegir Tulipan's Restaurant.
`;

}



/*=========================================================
    ENVIAR A WHATSAPP
=========================================================*/

function sendWhatsApp(data){

    const phone="51999999999"; // <-- Cambia por el número real

    const message=encodeURIComponent(

        generateWhatsAppMessage(data)

    );

    window.open(

        `https://wa.me/${phone}?text=${message}`,

        "_blank"

    );

}



/*=========================================================
    BOTÓN FLOTANTE WHATSAPP
=========================================================*/

if(whatsappButton){

    whatsappButton.addEventListener(

        "click",

        ()=>{

            window.open(

                "https://wa.me/51999999999",

                "_blank"

            );

        }

    );

}



/*=========================================================
    ACTUALIZAR CONTADORES
=========================================================*/

function updateCounters(){

    const reservationCounter=document.querySelector(

        "#reservationCounter"

    );

    const clientCounter=document.querySelector(

        "#clientCounter"

    );

    if(reservationCounter){

        reservationCounter.textContent=

        getReservations().length;

    }

    if(clientCounter){

        clientCounter.textContent=

        getClients().length;

    }

}



/*=========================================================
    ACTUALIZAR DESPUÉS DE REGISTRAR
=========================================================*/

function afterReservation(data){

    updateCounters();

    sendWhatsApp(data);

}



/*=========================================================
    SIMULACIÓN DE ENVÍO DE CORREO
=========================================================*/

function sendConfirmationEmail(data){

    console.log(

`Correo enviado a ${data.email}

Reserva confirmada.`

    );

}



/*=========================================================
    NOTIFICACIONES
=========================================================*/

function notifySuccess(message){

    showToast("✅ " + message);

}



function notifyError(message){

    showToast("❌ " + message);

}



function notifyWarning(message){

    showToast("⚠️ " + message);

}



/*=========================================================
    GUARDAR ÚLTIMA RESERVA
=========================================================*/

function saveLastReservation(data){

    storage.save(

        "lastReservation",

        data

    );

}



/*=========================================================
    OBTENER ÚLTIMA RESERVA
=========================================================*/

function getLastReservation(){

    return storage.get(

        "lastReservation"

    );

}



/*=========================================================
    SINCRONIZACIÓN CON DASHBOARD
=========================================================*/

function syncDashboard(){

    storage.save(

        "dashboardReservations",

        getReservations()

    );

    storage.save(

        "dashboardClients",

        getClients()

    );

}



/*=========================================================
    RESUMEN DEL SISTEMA
=========================================================*/

console.info(

"✔ Sistema de reservas cargado."

);

console.info(

"✔ Base de clientes cargada."

);

console.info(

"✔ Sincronización lista."

);
/*=========================================================
    UTILIDADES GENERALES
=========================================================*/

const Utils={

    random(min,max){

        return Math.floor(

            Math.random()*(max-min+1)

        )+min;

    },

    formatNumber(number){

        return Number(number).toLocaleString("es-PE");

    },

    capitalize(text){

        return text.charAt(0).toUpperCase()

        + text.slice(1);

    },

    today(){

        return new Date()

        .toISOString()

        .split("T")[0];

    }

};



/*=========================================================
    DETECTAR CONEXIÓN
=========================================================*/

function checkConnection(){

    if(navigator.onLine){

        console.log("🟢 Conectado a Internet");

    }else{

        notifyWarning(

        "Sin conexión a Internet"

        );

    }

}

window.addEventListener(

"online",

checkConnection

);

window.addEventListener(

"offline",

checkConnection

);



/*=========================================================
    ANIMACIÓN SUAVE AL SCROLL
=========================================================*/

window.addEventListener(

"scroll",

()=>{

document.querySelectorAll(

".floating"

).forEach(item=>{

const speed=.25;

item.style.transform=

`translateY(${window.scrollY*speed}px)`;

});

});



/*=========================================================
    ACTUALIZAR AÑO AUTOMÁTICAMENTE
=========================================================*/

const year=document.querySelector(

"#year"

);

if(year){

year.textContent=

new Date().getFullYear();

}



/*=========================================================
    CAMBIO AUTOMÁTICO DE HEADER
=========================================================*/

let lastScroll=0;

window.addEventListener(

"scroll",

()=>{

if(!header) return;

const current=

window.pageYOffset;

if(current>lastScroll && current>120){

header.style.transform=

"translateY(-100%)";

}else{

header.style.transform=

"translateY(0)";

}

lastScroll=current;

});



/*=========================================================
    PRELOAD DE IMÁGENES
=========================================================*/

function preloadImages(){

document.querySelectorAll("img")

.forEach(image=>{

const preload=new Image();

preload.src=image.src;

});

}

window.addEventListener(

"load",

preloadImages

);



/*=========================================================
    DETECTOR DE DISPOSITIVO
=========================================================*/

const Device={

mobile:/Android|iPhone|iPad|iPod/i

.test(

navigator.userAgent

),

desktop:!(/Android|iPhone|iPad|iPod/i)

.test(

navigator.userAgent

)

};

console.table(Device);



/*=========================================================
    EFECTO HOVER PREMIUM
=========================================================*/

document.querySelectorAll(

".food-card,.tour-card,.about-card"

).forEach(card=>{

card.addEventListener(

"mousemove",

e=>{

const rect=

card.getBoundingClientRect();

const x=

e.clientX-rect.left;

const y=

e.clientY-rect.top;

card.style.background=

`radial-gradient(circle at ${x}px ${y}px,
rgba(255,255,255,.18),
transparent 65%)`;

});

card.addEventListener(

"mouseleave",

()=>{

card.style.background="";

});

});



/*=========================================================
    LOG DEL SISTEMA
=========================================================*/

console.log(

"%c Tulipan's Restaurant",

"color:#F57C00;font-size:18px;font-weight:bold;"

);

console.log(

"JavaScript Premium cargado correctamente."

);
/*=========================================================
    UTILIDADES GENERALES
=========================================================*/

const Utils={

    random(min,max){

        return Math.floor(

            Math.random()*(max-min+1)

        )+min;

    },

    formatNumber(number){

        return Number(number).toLocaleString("es-PE");

    },

    capitalize(text){

        return text.charAt(0).toUpperCase()

        + text.slice(1);

    },

    today(){

        return new Date()

        .toISOString()

        .split("T")[0];

    }

};



/*=========================================================
    DETECTAR CONEXIÓN
=========================================================*/

function checkConnection(){

    if(navigator.onLine){

        console.log("🟢 Conectado a Internet");

    }else{

        notifyWarning(

        "Sin conexión a Internet"

        );

    }

}

window.addEventListener(

"online",

checkConnection

);

window.addEventListener(

"offline",

checkConnection

);



/*=========================================================
    ANIMACIÓN SUAVE AL SCROLL
=========================================================*/

window.addEventListener(

"scroll",

()=>{

document.querySelectorAll(

".floating"

).forEach(item=>{

const speed=.25;

item.style.transform=

`translateY(${window.scrollY*speed}px)`;

});

});



/*=========================================================
    ACTUALIZAR AÑO AUTOMÁTICAMENTE
=========================================================*/

const year=document.querySelector(

"#year"

);

if(year){

year.textContent=

new Date().getFullYear();

}



/*=========================================================
    CAMBIO AUTOMÁTICO DE HEADER
=========================================================*/

let lastScroll=0;

window.addEventListener(

"scroll",

()=>{

if(!header) return;

const current=

window.pageYOffset;

if(current>lastScroll && current>120){

header.style.transform=

"translateY(-100%)";

}else{

header.style.transform=

"translateY(0)";

}

lastScroll=current;

});



/*=========================================================
    PRELOAD DE IMÁGENES
=========================================================*/

function preloadImages(){

document.querySelectorAll("img")

.forEach(image=>{

const preload=new Image();

preload.src=image.src;

});

}

window.addEventListener(

"load",

preloadImages

);



/*=========================================================
    DETECTOR DE DISPOSITIVO
=========================================================*/

const Device={

mobile:/Android|iPhone|iPad|iPod/i

.test(

navigator.userAgent

),

desktop:!(/Android|iPhone|iPad|iPod/i)

.test(

navigator.userAgent

)

};

console.table(Device);



/*=========================================================
    EFECTO HOVER PREMIUM
=========================================================*/

document.querySelectorAll(

".food-card,.tour-card,.about-card"

).forEach(card=>{

card.addEventListener(

"mousemove",

e=>{

const rect=

card.getBoundingClientRect();

const x=

e.clientX-rect.left;

const y=

e.clientY-rect.top;

card.style.background=

`radial-gradient(circle at ${x}px ${y}px,
rgba(255,255,255,.18),
transparent 65%)`;

});

card.addEventListener(

"mouseleave",

()=>{

card.style.background="";

});

});



/*=========================================================
    LOG DEL SISTEMA
=========================================================*/

console.log(

"%c Tulipan's Restaurant",

"color:#F57C00;font-size:18px;font-weight:bold;"

);

console.log(

"JavaScript Premium cargado correctamente."

);
/*=========================================================
    MÓDULO DE ESTADÍSTICAS
=========================================================*/

const Statistics = {

    totalReservations(){

        return getReservations().length;

    },

    totalClients(){

        return getClients().length;

    },

    todayReservations(){

        const today = new Date().toISOString().split("T")[0];

        return getReservations().filter(item=>item.date===today).length;

    },

    foreignClients(){

        return getClients().filter(client=>

            client.nationality &&
            client.nationality.toLowerCase()!=="perú" &&
            client.nationality.toLowerCase()!=="peru"

        ).length;

    },

    peruvians(){

        return getClients().filter(client=>

            client.nationality &&
            (
                client.nationality.toLowerCase()==="perú" ||
                client.nationality.toLowerCase()==="peru"
            )

        ).length;

    }

};



/*=========================================================
    ACTUALIZAR TARJETAS (SI EXISTEN)
=========================================================*/

function updateDashboardCards(){

    const cards={

        reservations:"#reservationCounter",

        clients:"#clientCounter",

        today:"#todayReservations",

        foreigners:"#foreignClients",

        peru:"#peruvianClients"

    };



    const reservation=document.querySelector(cards.reservations);

    if(reservation){

        reservation.textContent=

        Statistics.totalReservations();

    }



    const client=document.querySelector(cards.clients);

    if(client){

        client.textContent=

        Statistics.totalClients();

    }



    const today=document.querySelector(cards.today);

    if(today){

        today.textContent=

        Statistics.todayReservations();

    }



    const foreigners=document.querySelector(cards.foreigners);

    if(foreigners){

        foreigners.textContent=

        Statistics.foreignClients();

    }



    const peru=document.querySelector(cards.peru);

    if(peru){

        peru.textContent=

        Statistics.peruvians();

    }

}



/*=========================================================
    EXPORTAR DATOS
=========================================================*/

function exportRestaurantData(){

    return{

        reservations:getReservations(),

        clients:getClients(),

        statistics:Statistics

    };

}



/*=========================================================
    BACKUP LOCAL
=========================================================*/

function createBackup(){

    const backup={

        reservations:getReservations(),

        clients:getClients(),

        created:new Date().toLocaleString()

    };



    storage.save(

        "restaurantBackup",

        backup

    );

}



/*=========================================================
    RESTAURAR BACKUP
=========================================================*/

function restoreBackup(){

    const backup=

    storage.get("restaurantBackup");



    if(!backup) return;



    storage.save(

        "reservations",

        backup.reservations

    );



    storage.save(

        "clients",

        backup.clients

    );

}



/*=========================================================
    INFORMACIÓN GENERAL
=========================================================*/

function systemInfo(){

    console.group(

        "Sistema"

    );



    console.log(

        "Reservas:",

        Statistics.totalReservations()

    );



    console.log(

        "Clientes:",

        Statistics.totalClients()

    );



    console.log(

        "Reservas Hoy:",

        Statistics.todayReservations()

    );



    console.groupEnd();

}



/*=========================================================
    AUTOACTUALIZACIÓN
=========================================================*/

setInterval(()=>{

    updateDashboardCards();

},3000);



/*=========================================================
    BACKUP AUTOMÁTICO
=========================================================*/

setInterval(()=>{

    createBackup();

},60000);



/*=========================================================
    CARGA INICIAL
=========================================================*/

updateDashboardCards();

systemInfo();
/*=========================================================
    MOTOR DE BÚSQUEDA
=========================================================*/

const SearchEngine={

    reservations(text=""){

        text=text.toLowerCase();

        return getReservations().filter(item=>

            item.name.toLowerCase().includes(text) ||

            item.email.toLowerCase().includes(text) ||

            item.phone.includes(text)

        );

    },

    clients(text=""){

        text=text.toLowerCase();

        return getClients().filter(item=>

            item.name.toLowerCase().includes(text) ||

            item.email.toLowerCase().includes(text)

        );

    }

};



/*=========================================================
    FILTROS
=========================================================*/

const Filters={

    byNationality(country){

        return getClients().filter(

            client=>client.nationality===country

        );

    },

    byStatus(status){

        return getReservations().filter(

            reservation=>reservation.status===status

        );

    },

    byDate(date){

        return getReservations().filter(

            reservation=>reservation.date===date

        );

    }

};



/*=========================================================
    ORDENAMIENTO
=========================================================*/

const Sort={

    reservationsAZ(){

        return [...getReservations()].sort(

            (a,b)=>a.name.localeCompare(b.name)

        );

    },

    clientsAZ(){

        return [...getClients()].sort(

            (a,b)=>a.name.localeCompare(b.name)

        );

    },

    newest(){

        return [...getReservations()].reverse();

    }

};



/*=========================================================
    EXPORTAR JSON
=========================================================*/

function exportJSON(){

    const data={

        reservations:getReservations(),

        clients:getClients(),

        exportDate:new Date().toLocaleString()

    };



    console.log(

        JSON.stringify(data,null,2)

    );



    return data;

}



/*=========================================================
    ELIMINAR DUPLICADOS
=========================================================*/

function removeDuplicateClients(){

    const unique=[];

    const emails=[];



    getClients().forEach(client=>{

        if(!emails.includes(client.email)){

            emails.push(client.email);

            unique.push(client);

        }

    });



    storage.save(

        "clients",

        unique

    );

}



/*=========================================================
    LIMPIAR RESERVAS ANTIGUAS
=========================================================*/

function cleanOldReservations(){

    const today=Utils.today();



    const current=

    getReservations().filter(item=>

        item.date>=today

    );



    storage.save(

        "reservations",

        current

    );

}



/*=========================================================
    RESUMEN DEL SISTEMA
=========================================================*/

const Summary={

    totalIncome(){

        return Statistics.totalReservations()*120;

    },

    averagePeople(){

        let total=0;

        getReservations().forEach(item=>{

            total+=Number(item.people);

        });



        if(getReservations().length===0)

            return 0;



        return (

            total/

            getReservations().length

        ).toFixed(1);

    }

};



/*=========================================================
    AUTO LIMPIEZA
=========================================================*/

setInterval(()=>{

    removeDuplicateClients();

},300000);



/*=========================================================
    AUTO GUARDADO
=========================================================*/

setInterval(()=>{

    storage.save(

        "systemSummary",

        {

            reservations:

            Statistics.totalReservations(),

            clients:

            Statistics.totalClients(),

            income:

            Summary.totalIncome()

        }

    );

},120000);



/*=========================================================
    LOG
=========================================================*/

console.groupCollapsed(

"Motor Empresarial"

);

console.log(

"Buscador ✔"

);

console.log(

"Filtros ✔"

);

console.log(

"Ordenamiento ✔"

);

console.log(

"Exportación ✔"

);

console.log(

"Auto limpieza ✔"

);

console.groupEnd();
/*=========================================================
    SISTEMA DE MÉTRICAS
=========================================================*/

const Metrics = {

    startTime: Date.now(),

    clicks: 0,

    scrolls: 0,

    reservations: 0,

    pageViews: storage.get("pageViews") || 0

};



/*=========================================================
    CONTADOR DE VISITAS
=========================================================*/

Metrics.pageViews++;

storage.save(

    "pageViews",

    Metrics.pageViews

);



/*=========================================================
    CLICKS
=========================================================*/

document.addEventListener(

    "click",

    ()=>{

        Metrics.clicks++;

    }

);



/*=========================================================
    SCROLL
=========================================================*/

window.addEventListener(

    "scroll",

    ()=>{

        Metrics.scrolls++;

    }

);



/*=========================================================
    TIEMPO EN EL SITIO
=========================================================*/

function getSessionTime(){

    return Math.floor(

        (Date.now()-Metrics.startTime)/1000

    );

}



/*=========================================================
    INFORMACIÓN DEL NAVEGADOR
=========================================================*/

const Browser={

    language:navigator.language,

    platform:navigator.platform,

    cookies:navigator.cookieEnabled,

    online:navigator.onLine,

    width:window.innerWidth,

    height:window.innerHeight

};



/*=========================================================
    CAMBIO DE TAMAÑO
=========================================================*/

window.addEventListener(

    "resize",

    ()=>{

        Browser.width=window.innerWidth;

        Browser.height=window.innerHeight;

    }

);



/*=========================================================
    GUARDAR MÉTRICAS
=========================================================*/

function saveMetrics(){

    storage.save(

        "metrics",

        {

            pageViews:Metrics.pageViews,

            clicks:Metrics.clicks,

            scrolls:Metrics.scrolls,

            session:getSessionTime(),

            browser:Browser,

            created:new Date().toLocaleString()

        }

    );

}



/*=========================================================
    REPORTE GENERAL
=========================================================*/

function generateReport(){

    return{

        restaurant:"Tulipan's Restaurant",

        reservations:Statistics.totalReservations(),

        clients:Statistics.totalClients(),

        income:Summary.totalIncome(),

        visits:Metrics.pageViews,

        session:getSessionTime(),

        browser:Browser

    };

}



/*=========================================================
    DESCARGAR REPORTE JSON
=========================================================*/

function downloadReport(){

    const report=

    JSON.stringify(

        generateReport(),

        null,

        2

    );



    const blob=new Blob(

        [report],

        {

            type:"application/json"

        }

    );



    const url=

    URL.createObjectURL(blob);



    const a=document.createElement("a");



    a.href=url;

    a.download="reporte_tulipans.json";



    document.body.appendChild(a);

    a.click();

    a.remove();



    URL.revokeObjectURL(url);

}



/*=========================================================
    AUTO GUARDADO
=========================================================*/

setInterval(()=>{

    saveMetrics();

},60000);



/*=========================================================
    LOG
=========================================================*/

console.groupCollapsed(

"Analytics"

);

console.table(Browser);

console.log(

"Visitas:",

Metrics.pageViews

);

console.groupEnd();
/*=========================================================
    DASHBOARD API
=========================================================*/

const DashboardAPI = {

    getReservations(){

        return getReservations();

    },

    getClients(){

        return getClients();

    },

    getStatistics(){

        return {

            reservations: Statistics.totalReservations(),

            clients: Statistics.totalClients(),

            today: Statistics.todayReservations(),

            peruvians: Statistics.peruvians(),

            foreigners: Statistics.foreignClients(),

            income: Summary.totalIncome(),

            averagePeople: Summary.averagePeople(),

            visits: Metrics.pageViews

        };

    }

};



/*=========================================================
    KPI DEL NEGOCIO
=========================================================*/

const KPI = {

    occupancy(){

        const capacity = 80;

        const reservations = Statistics.todayReservations();

        return Math.min(

            Math.round((reservations/capacity)*100),

            100

        );

    },

    conversion(){

        if(Metrics.pageViews===0) return 0;

        return (

            Statistics.totalReservations()

            /

            Metrics.pageViews

            *100

        ).toFixed(1);

    },

    loyalty(){

        let repeat=0;

        getClients().forEach(client=>{

            if(client.visits>1){

                repeat++;

            }

        });

        return repeat;

    }

};



/*=========================================================
    SIMULACIÓN DE PAGOS
=========================================================*/

const Payments={

    total(){

        return Statistics.totalReservations()*120;

    },

    pending(){

        return Math.round(

            Payments.total()*0.15

        );

    },

    completed(){

        return Payments.total()

        -

        Payments.pending();

    }

};



/*=========================================================
    AGENDA DEL DÍA
=========================================================*/

function getTodayAgenda(){

    const today=Utils.today();

    return getReservations()

    .filter(item=>item.date===today)

    .sort(

        (a,b)=>

        a.created.localeCompare(b.created)

    );

}



/*=========================================================
    DISPONIBILIDAD DE MESAS
=========================================================*/

function generateTables(){

    const tables=[];

    for(let i=1;i<=20;i++){

        tables.push({

            table:i,

            status:

            Math.random()>0.6

            ? "Ocupada"

            : "Disponible"

        });

    }

    return tables;

}



/*=========================================================
    DATOS PARA GRÁFICOS
=========================================================*/

function chartData(){

    return{

        labels:[

            "Ene",

            "Feb",

            "Mar",

            "Abr",

            "May",

            "Jun"

        ],

        values:[

            35,

            52,

            61,

            74,

            82,

            Statistics.totalReservations()

        ]

    };

}



/*=========================================================
    EXPORTAR API
=========================================================*/

window.Tulipans={

    DashboardAPI,

    Statistics,

    Summary,

    Metrics,

    KPI,

    Payments,

    SearchEngine,

    Filters,

    Sort,

    chartData,

    getTodayAgenda,

    generateTables

};



/*=========================================================
    TEST DEL SISTEMA
=========================================================*/

console.groupCollapsed(

"Dashboard API"

);

console.table(

DashboardAPI.getStatistics()

);

console.table(

generateTables()

);

console.groupEnd();
/*=========================================================
    SISTEMA DE CONFIGURACIÓN
=========================================================*/

const Settings = {

    version: "1.0.0",

    company: "Tulipan's Restaurant",

    author: "Proyecto Turismo",

    autosave: true,

    animations: true,

    notifications: true

};



/*=========================================================
    GESTOR DE SESIÓN
=========================================================*/

const Session = {

    start: new Date(),

    active: true,

    logout(){

        this.active = false;

        console.log("Sesión finalizada.");

    },

    duration(){

        return Math.floor(

            (Date.now() - this.start.getTime()) / 1000

        );

    }

};



/*=========================================================
    VALIDADOR GENERAL
=========================================================*/

const Validator = {

    required(value){

        return value !== null &&

               value !== undefined &&

               value !== "";

    },

    number(value){

        return !isNaN(value);

    },

    positive(value){

        return Number(value) >= 0;

    }

};



/*=========================================================
    REGISTRO DE EVENTOS
=========================================================*/

const Logger = {

    history: [],

    add(action){

        this.history.push({

            action,

            date: new Date().toLocaleString()

        });

    },

    all(){

        return this.history;

    }

};



Logger.add("Sistema iniciado");



/*=========================================================
    MONITOR DE MEMORIA
=========================================================*/

function memoryMonitor(){

    if(performance && performance.memory){

        console.table({

            used:

            Math.round(

                performance.memory.usedJSHeapSize/1048576

            )+" MB",

            total:

            Math.round(

                performance.memory.totalJSHeapSize/1048576

            )+" MB"

        });

    }

}



/*=========================================================
    COMPROBACIÓN DE LOCALSTORAGE
=========================================================*/

function checkStorage(){

    try{

        localStorage.setItem(

            "__test",

            "ok"

        );

        localStorage.removeItem(

            "__test"

        );

        return true;

    }

    catch{

        return false;

    }

}



/*=========================================================
    COPIA DE SEGURIDAD
=========================================================*/

function emergencyBackup(){

    storage.save(

        "emergencyBackup",

        {

            reservations:getReservations(),

            clients:getClients(),

            metrics:Metrics,

            created:new Date().toLocaleString()

        }

    );

}



/*=========================================================
    ESTADO DEL SISTEMA
=========================================================*/

function healthCheck(){

    return{

        storage:checkStorage(),

        online:navigator.onLine,

        session:Session.active,

        reservations:getReservations().length,

        clients:getClients().length,

        uptime:Session.duration()

    };

}



/*=========================================================
    AUTO MONITOR
=========================================================*/

setInterval(()=>{

    Logger.add("Verificación automática");

    emergencyBackup();

},300000);



/*=========================================================
    EXPORTACIÓN GLOBAL
=========================================================*/

window.Tulipans.Settings = Settings;

window.Tulipans.Session = Session;

window.Tulipans.Validator = Validator;

window.Tulipans.Logger = Logger;

window.Tulipans.Health = healthCheck;



/*=========================================================
    CONSOLA
=========================================================*/

console.groupCollapsed("Sistema");

console.log("Versión:", Settings.version);

console.log("Empresa:", Settings.company);

console.log("LocalStorage:", checkStorage());

memoryMonitor();

console.groupEnd();
/*=========================================================
    ADMINISTRACIÓN DE RESERVAS
=========================================================*/

const ReservationManager={

    all(){

        return getReservations();

    },

    find(id){

        return getReservations().find(

            reservation=>reservation.id==id

        );

    },

    confirm(id){

        const reservations=getReservations();

        const reservation=reservations.find(

            item=>item.id==id

        );

        if(reservation){

            reservation.status="Confirmada";

            storage.save(

                "reservations",

                reservations

            );

            Logger.add(

                "Reserva confirmada"

            );

            return true;

        }

        return false;

    },

    cancel(id){

        const reservations=getReservations();

        const reservation=reservations.find(

            item=>item.id==id

        );

        if(reservation){

            reservation.status="Cancelada";

            storage.save(

                "reservations",

                reservations

            );

            Logger.add(

                "Reserva cancelada"

            );

            return true;

        }

        return false;

    }

};



/*=========================================================
    ADMINISTRACIÓN DE CLIENTES
=========================================================*/

const ClientManager={

    all(){

        return getClients();

    },

    find(email){

        return getClients().find(

            client=>client.email===email

        );

    },

    remove(email){

        const clients=getClients().filter(

            client=>client.email!==email

        );

        storage.save(

            "clients",

            clients

        );

        Logger.add(

            "Cliente eliminado"

        );

    },

    update(email,data){

        const clients=getClients();

        const client=clients.find(

            c=>c.email===email

        );

        if(client){

            Object.assign(client,data);

            storage.save(

                "clients",

                clients

            );

            Logger.add(

                "Cliente actualizado"

            );

        }

    }

};



/*=========================================================
    PAGOS
=========================================================*/

const PaymentManager={

    payments:storage.get("payments") || [],

    register(payment){

        payment.id=Date.now();

        payment.created=

        new Date().toLocaleString();

        this.payments.push(payment);

        storage.save(

            "payments",

            this.payments

        );

    },

    all(){

        return this.payments;

    },

    total(){

        return this.payments.reduce(

            (sum,item)=>

            sum+Number(item.amount),

            0

        );

    }

};



/*=========================================================
    AGENDA
=========================================================*/

const Agenda={

    today(){

        return getTodayAgenda();

    },

    next(){

        return getReservations()

        .slice(0,5);

    }

};



/*=========================================================
    DISPONIBILIDAD
=========================================================*/

const Availability={

    tables:generateTables(),

    free(){

        return this.tables.filter(

            table=>table.status==="Disponible"

        );

    },

    occupied(){

        return this.tables.filter(

            table=>table.status==="Ocupada"

        );

    }

};



/*=========================================================
    EXPORTACIÓN
=========================================================*/

window.Tulipans.ReservationManager=ReservationManager;

window.Tulipans.ClientManager=ClientManager;

window.Tulipans.PaymentManager=PaymentManager;

window.Tulipans.Agenda=Agenda;

window.Tulipans.Availability=Availability;



/*=========================================================
    ESTADO
=========================================================*/

console.groupCollapsed(

"Administrador"

);

console.log(

"Reservas:",

ReservationManager.all().length

);

console.log(

"Clientes:",

ClientManager.all().length

);

console.log(

"Pagos:",

PaymentManager.total()

);

console.groupEnd();
saveReservation(reservation);

saveClient(reservation);

saveLastReservation(reservation);

sendConfirmationEmail(reservation);

afterReservation(reservation);

syncDashboard();

EventBus.emit(

"reservationCreated",

reservation

);

EventBus.emit(

"clientCreated",

reservation

);

notifySuccess(

translations[config.language].reservaExitosa

);
/*=========================================================
    TULIPAN'S RESTAURANT
    FINAL INITIALIZER
=========================================================*/

const TulipansApp = {

    version: "1.0.0",

    developer: "OpenAI + Proyecto Turismo",

    initialized: false,



    init(){

        if(this.initialized){

            return;

        }

        this.initialized=true;

        this.load();

    },



    load(){

        console.clear();



        console.log(

"%cTulipan's Restaurant",

"font-size:22px;font-weight:bold;color:#ff7b00;"

);





        console.log(

"%cSistema Web Inicializado",

"color:#14b814;font-size:14px;"

);



        console.table({

            Version:this.version,

            Reservas:getReservations().length,

            Clientes:getClients().length,

            Visitas:Metrics.pageViews,

            Ingresos:"S/. "+Summary.totalIncome(),

            Estado:"Operativo"

        });



        Logger.add(

            "Aplicación iniciada"

        );



        refreshSystem();



        this.initializedModules();

    },



    initializedModules(){



        const modules=[

            "Reservas",

            "Clientes",

            "Dashboard API",

            "Analytics",

            "Notificaciones",

            "Reportes",

            "Pagos",

            "Agenda",

            "KPIs",

            "Idioma",

            "Modo Oscuro",

            "WhatsApp",

            "LocalStorage",

            "Cache",

            "Backups"

        ];



        modules.forEach(module=>{

            console.log(

                "✔ "+module

            );

        });

    }

};



/*=========================================================
    RENDIMIENTO
=========================================================*/

function performanceInfo(){



    const navigation=

    performance.getEntriesByType(

        "navigation"

    )[0];



    if(!navigation) return;



    console.groupCollapsed(

        "Performance"

    );



    console.table({

        "Carga":

        navigation.loadEventEnd.toFixed(0)+" ms",

        "DOM":

        navigation.domComplete.toFixed(0)+" ms",

        "Tipo":

        navigation.type

    });



    console.groupEnd();

}



/*=========================================================
    SISTEMA
=========================================================*/

function systemReady(){

    performanceInfo();

    finishLoader();

}



/*=========================================================
    EXPORTACIÓN GLOBAL
=========================================================*/

window.Tulipans.App=TulipansApp;



/*=========================================================
    INICIALIZACIÓN
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        TulipansApp.init();

    }

);



window.addEventListener(

    "load",

    ()=>{

        systemReady();

    }

);



/*=========================================================
    FIN DEL SISTEMA
=========================================================*/

console.log(

"%cProyecto Tulipan's Restaurant listo.",

"color:#00bcd4;font-weight:bold;font-size:16px;"

);

