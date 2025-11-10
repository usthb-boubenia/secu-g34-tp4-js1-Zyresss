"use strict"; // Mode strict, vu dans le slide 51

// Tableaux d'Objets, vu dans les slides 38, 39 et 40
const students = [ // Déclaration de constante, vu dans le slide 51
    { id: 1000, firstName: "JOHN", lastName: "DOE", average: 14, class: 5 }, // Objets, vu dans le slide 39
    { id: 2000, firstName: "BOB", lastName: "CARLTON", average: 7, class: 1 },
    { id: 3000, firstName: "RAYANE", lastName: "SMITH", average: 13, class: 3 }
];

// Fonctions, vu dans le slide 45 et 46
function B(average) {
    // Conditions (if...else), vu dans le slide 42
    return average >= 10;
}

// Fonctions, vu dans le slide 45 et 46
function A() {
    // Boucles (for...of), vu dans le slide 44
    for (const student of students) { // Déclaration de constante, vu dans le slide 51
        const result = B(student.average); // Déclaration de constante, vu dans le slide 51
        console.log(`Student ${student.firstName} ${student.lastName}: ${result ? 'Admis' : 'Ajourné'}`); // console.log(), vu dans le slide 33; Template literals, vu dans le slide 141
    }
}
