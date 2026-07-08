/* =====================================================
   TULIPAN'S RESTAURANT
   SISTEMA ADMINISTRATIVO
===================================================== */



document.addEventListener(
"DOMContentLoaded",
()=>{



/* =====================================================
   NAVEGACIÓN ENTRE SECCIONES
===================================================== */


window.mostrarSeccion=function(id){



let secciones=
document.querySelectorAll(".section");



secciones.forEach(
(seccion)=>{


seccion.classList.remove(
"active"
);


});



let seleccionada=
document.getElementById(id);



if(seleccionada){


seleccionada.classList.add(
"active"
);


}


};









/* =====================================================
   MODO OSCURO
===================================================== */


window.modoOscuro=function(){


document.body.classList.toggle(
"dark"
);



};









/* =====================================================
   BASE DE DATOS CLIENTES
===================================================== */


let clientes=
JSON.parse(
localStorage.getItem(
"clientesTulipans"
)

)
||
[



{


dni:"71234567",

nombre:"Carlos Mendoza",

pais:"Perú 🇵🇪",

correo:"carlos@gmail.com",

telefono:"987654321",

consumo:"S/250"


},




{


dni:"75432189",

nombre:"Emily Johnson",

pais:"USA 🇺🇸",

correo:"emily@gmail.com",

telefono:"998877665",

consumo:"S/180"


},



{


dni:"74856321",

nombre:"Lucía Fernández",

pais:"España 🇪🇸",

correo:"lucia@gmail.com",

telefono:"976543210",

consumo:"S/320"


}


];








localStorage.setItem(
"clientesTulipans",
JSON.stringify(clientes)
);









/* =====================================================
   CARGAR CLIENTES
===================================================== */


const tabla=
document.getElementById(
"tablaClientes"
);





function cargarClientes(lista){



tabla.innerHTML="";



lista.forEach(
(cliente)=>{



let fila=
document.createElement(
"tr"
);



fila.innerHTML=`

<td>${cliente.dni}</td>

<td>${cliente.nombre}</td>

<td>${cliente.pais}</td>

<td>${cliente.correo}</td>

<td>${cliente.telefono}</td>

<td>${cliente.consumo}</td>

`;



tabla.appendChild(
fila
);



});



}





cargarClientes(clientes);









/* =====================================================
   BUSCADOR
===================================================== */


let buscador=
document.getElementById(
"buscarCliente"
);



if(buscador){



buscador.addEventListener(
"keyup",
()=>{



let texto=
buscador.value
.toLowerCase();



let resultado=
clientes.filter(
(cliente)=>


cliente.nombre
.toLowerCase()
.includes(texto)

||

cliente.pais
.toLowerCase()
.includes(texto)


);



cargarClientes(
resultado
);



});


}









/* =====================================================
   NUEVO CLIENTE
===================================================== */


window.nuevoCliente=function(){



let nombre=
prompt(
"Ingrese nombre del cliente:"
);



if(!nombre)
return;



let dni=
prompt(
"Ingrese DNI:"
);



let pais=
prompt(
"Nacionalidad:"
);



let correo=
prompt(
"Correo:"
);



let telefono=
prompt(
"WhatsApp:"
);




let nuevo={


dni:dni,

nombre:nombre,

pais:pais,

correo:correo,

telefono:telefono,

consumo:"S/0"


};



clientes.push(
nuevo
);



localStorage.setItem(

"clientesTulipans",

JSON.stringify(clientes)

);



cargarClientes(
clientes
);



alert(
"Cliente registrado correctamente"
);



};









/* =====================================================
   GRAFICO RESERVAS
===================================================== */


new Chart(

document.getElementById(
"chartReservas"
),

{


type:"bar",



data:{


labels:[

"Ene",
"Feb",
"Mar",
"Abr",
"May",
"Jun"

],



datasets:[{


label:
"Reservas",

data:[

180,
220,
250,
280,
300,
328

]

}]

},



options:{


responsive:true


}


}

);









/* =====================================================
   GRAFICO VENTAS
===================================================== */


new Chart(

document.getElementById(
"chartVentas"
),

{


type:"line",


data:{


labels:[

"Enero",
"Febrero",
"Marzo",
"Abril"

],



datasets:[{


label:
"Ventas S/",


data:[

25000,
34000,
42000,
58420

]


}]


}



}

);









/* =====================================================
   GRAFICO CLIENTES
===================================================== */


new Chart(

document.getElementById(
"chartClientes"
),

{


type:"doughnut",


data:{


labels:[

"Perú",
"USA",
"España",
"Otros"

],



datasets:[{


data:[

60,
20,
12,
8

]


}]


}



}

);









/* =====================================================
   RESERVAS SIMULADAS
===================================================== */


let reservas=[


{

cliente:"Carlos Mendoza",

fecha:"07/07/2026",

hora:"20:00",

mesa:5

},



{


cliente:"Emily Johnson",

fecha:"08/07/2026",

hora:"19:30",

mesa:3


}


];





console.log(
"Reservas:",
reservas
);









/* =====================================================
   ESTADÍSTICAS
===================================================== */


let estadisticas={


clientes:
clientes.length,


reservas:
reservas.length,


ventas:
58420,


satisfaccion:
92


};



console.log(

"Tulipan's Analytics",

estadisticas

);







});