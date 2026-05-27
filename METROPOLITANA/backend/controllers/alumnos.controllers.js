import { TablaAlumnos } from "../models/alumnos.models";

TablaAlumnos.create({

    nombre: "Karla",
    caficacion: 10,
    Materia: "ingles",
})

TablaAlumnos.create({

    nombre: "Ricardo",
    calicacion: 9,
    Materia: "matematicas",
})

TablaAlumnos.create({

    nombre: "Juan",
    calificacion: 8,
    Mateia: "español",
})

TablaAlumnos.create({

    nombe: "Renata",
    calificacion: 9,
    Materia: "biologia",
})



export const test = () => console.log("Si, se esta llamando al controlador")