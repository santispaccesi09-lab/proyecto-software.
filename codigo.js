function login(){

    let usuario =
    document.getElementById("usuario").value;

    let password =
    document.getElementById("password").value;

    if(usuario == "admin" && password == "1234"){

        window.location.href =
        "index2.html";
    }

    else{

        document.getElementById("error").innerHTML =
        "Usuario o contraseña incorrectos";
    }
}

function limpiar(){

    document.getElementById("usuario").value = "";

    document.getElementById("password").value = "";

    document.getElementById("error").innerHTML = "";
}

function random(max){

    let numero;

    numero = Math.random() * max;

    numero = parseInt(numero);

    return numero;
}

function guardarEquipos(){

    let equipo1 =
    document.getElementById("equipo1").value;

    let equipo2 =
    document.getElementById("equipo2").value;

    if(equipo1 == equipo2){

        alert("Elegí equipos diferentes");
    }

    else{

        localStorage.setItem(
            "equipo1",
            equipo1
        );

        localStorage.setItem(
            "equipo2",
            equipo2
        );

        window.location.href =
        "index3.html";
    }
}

let jugadores = {

    "River": [

        "Gonzalo Montiel",
        "Martínez Quarta",
        "Lautaro Rivero",
        "Marcos Acuña",
        "Fausto Vera",
        "Aníbal Moreno",
        "Tomás Galván",
        "Maximiliano Meza",
        "Facundo Colidio",
        "Sebastián Driussi"
    ],

    "Boca": [

        "Luis Advíncula",
        "Jorge Figal",
        "Lautaro Di Lollo",
        "Lautaro Blanco",
        "Santiago Ascacibar",
        "Leandro Paredes",
        "Milton Delgado",
        "Tomás Aranda",
        "Miguel Merentiel",
        "Adam Bareiro"
    ],

    "Belgrano": [

        "Alcides Benítez",
        "Leonardo Morales",
        "Lisandro López",
        "Adrián Sporle",
        "Santiago Longo",
        "Adrián Sánchez",
        "Franco Vázquez",
        "Emiliano Rigoni",
        "Lucas Zelarayán",
        "Lucas Passerini"
    ],

    "Real Madrid": [

        "Alexander-Arnold",
        "Militão",
        "Rüdiger",
        "Fran García",
        "Tchouaméni",
        "Camavinga",
        "Bellingham",
        "Franco Mastantuono",
        "Vinicius Jr.",
        "Rodrygo"
    ],

    "Barcelona": [

        "Koundé",
        "Araújo",
        "Cubarsí",
        "Cancelo",
        "Pedri",
        "Gavi",
        "Dani Olmo",
        "Raphinha",
        "Lamine Yamal",
        "Robert Lewandowski"
    ],

    "Atlético Madrid": [

        "Molina",
        "Giménez",
        "Le Normand",
        "Reinildo",
        "De Paul",
        "Gallagher",
        "Pablo Barrios",
        "Griezmann",
        "Julián Álvarez",
        "Sørloth"
    ],

    "Manchester City": [

        "Walker",
        "Ruben Dias",
        "Gvardiol",
        "Aké",
        "Kovacic",
        "Bernardo Silva",
        "Phil Foden",
        "Kevin De Bruyne",
        "Savinho",
        "Erling Haaland"
    ],

    "Liverpool": [

        "Alexander-Arnold",
        "Van Dijk",
        "Konaté",
        "Robertson",
        "Mac Allister",
        "Szoboszlai",
        "Gravenberch",
        "Mohamed Salah",
        "Luis Díaz",
        "Darwin Núñez"
    ],

    "Arsenal": [

        "Ben White",
        "Saliba",
        "Gabriel",
        "Timber",
        "Declan Rice",
        "Ødegaard",
        "Mikel Merino",
        "Saka",
        "Havertz",
        "Trossard"
    ]
};

if(document.getElementById("resultado")){

    let equipo1 =
    localStorage.getItem("equipo1");

    let equipo2 =
    localStorage.getItem("equipo2");

    let goles1 = random(5);

    let goles2 = random(5);

    let tiros1 = random(8,15);

    let tiros2 = random(8,15);

    let posesion1 = random(100);

    let posesion2 =
    100 - posesion1;

    let golesTexto1 = "";

    let golesTexto2 = "";

    for(let i = 0; i < goles1; i++){

        let jugador =
        jugadores[equipo1][
            random(jugadores[equipo1].length)
        ];

        let minuto =
        random(90) + 1;

        golesTexto1 +=
        ` ${jugador} (${minuto}') <br>`;
    }

    for(let i = 0; i < goles2; i++){

        let jugador =
        jugadores[equipo2][
            random(jugadores[equipo2].length)
        ];

        let minuto =
        random(90) + 1;

        golesTexto2 +=
        ` ${jugador} (${minuto}') <br>`;
    }

    if(goles1 == 0){

        golesTexto1 = "Sin goles";
    }

    if(goles2 == 0){

        golesTexto2 = "Sin goles";
    }

    document.getElementById("resultado").innerHTML =

    `
    <h2>
    ${equipo1} ${goles1}
    -
    ${goles2} ${equipo2}
    </h2>

    <hr>

    <p>
     Goles ${equipo1}: <br>
    ${golesTexto1}
    </p>

    <p>
     Goles ${equipo2}: <br>
    ${golesTexto2}
    </p>

    <p>
     Tiros ${equipo1}:
    ${tiros1}
    </p>

    <p>
     Tiros ${equipo2}:
    ${tiros2}
    </p>

    <p>
     Posesión ${equipo1}:
    ${posesion1}%
    </p>

    <p>
     Posesión ${equipo2}:
    ${posesion2}%
    </p>
    `;
}