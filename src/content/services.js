// Bloques de la grilla. El orden define el de pantalla en mobile y el footer.
// footerOrder: posición en el footer.
// area: posición en la grilla (ver sections/ServicesGrid/services-grid.css).
export const services = [
  {
    id: "Personalizado",
    footerOrder: 1,
    title: "Personalizado",
    image: "fuerza2",
    sizes: "(max-width: 768px) 150vh, 100vw",
    area: "header",
    reveal: "fade-right",
    paragraphs: [
      "Un programa diseñado específicamente para vos, teniendo en cuenta tus metas, nivel de condición física actual y cualquier restricción o lesión.",
      "Asesoramiento individualizado de nuestros entrenadores expertos para asegurarte de realizar los ejercicios correctamente y maximizar tus resultados.",
      "Seguimiento de tu progreso y ajustes regulares en tu plan de entrenamiento para garantizar que sigas avanzando hacia tus metas.",
    ],
  },
  {
    id: "Grupal",
    footerOrder: 2,
    title: "Grupal",
    image: "grupal",
    sizes: "(max-width: 768px) 150vh, 33vw",
    area: "sidebar",
    reveal: "fade-right",
    paragraphs: [
      "Motivación y apoyo de un grupo de personas con objetivos similares.",
      "Dinámicas de grupo que te mantendrán motivado/a y comprometido/a con tu entrenamiento.",
      "Precios más accesibles en comparación con el entrenamiento personalizado individual, sin sacrificar la calidad y la atención.",
    ],
  },
  {
    id: "about",
    footerOrder: 5,
    title: "Sobre mí",
    image: "nano",
    sizes: "(max-width: 768px) 100vw, 33vw",
    area: "main",
    reveal: "fade-left",
    paragraphs: [
      "Soy Juan Manuel Della Salla, Profesor de Educación Física, egresado en el I.S.C.J.\nPreparador Físico y Entrenador Personal.\nMe dedico a realizar rutinas diseñadas específicamente a las necesidades individuales de cada alumno ofreciendo una amplia variedad de herramientas, acompañándote en el proceso para que logres tu mejor versión en el entrenamiento de cuerpo completo y la construcción de fuerza.",
    ],
    extra: {
      heading: "¿Por qué elegirnos?",
      text: "Entorno amigable y motivador que te ayudará a mantener el compromiso y la dedicación. Flexibilidad de horarios para adaptarse a tu agenda ocupada. Resultados probados y testimonios de clientes satisfechos que han alcanzado sus metas con nuestro programa de entrenamiento.",
    },
  },
  {
    id: "StrengthTraining",
    footerOrder: 4,
    title: "Strength training",
    image: "fuerza",
    sizes: "(max-width: 768px) 150vh, 67vw",
    area: "footer",
    reveal: "fade-up-right",
    paragraphs: [
      "Es un sistema de entrenamiento de fuerza y acondicionamiento basado en ejercicios funcionales constantemente variados de alta intensidad. Mejorando notablemente la capacidad cardiovascular, resistencia, fuerza, flexibilidad, potencia, velocidad, coordinación, agilidad, equilibrio y precisión.",
      "Utilizamos diversas técnicas y movimientos aplicables a la vida diaria que se pueden adaptar a cualquier persona, independientemente de su edad, sexo, capacidades o experiencia previa. Nuestro compromiso es trabajar en niveles de intensidad que se adapten a cada individuo, adaptando cargas, tiempo y volumen acorde al objetivo personal.",
    ],
  },
  {
    id: "FullBody",
    footerOrder: 3,
    title: "Full body",
    image: "bodyg",
    sizes: "(max-width: 768px) 150vh, 33vw",
    area: "test",
    reveal: "flip-up",
    scrollable: true,
    paragraphs: [
      "Entrenamientos que involucran el cuerpo en su totalidad, activando una gran cantidad de músculos en simultáneo; a diferencia de un gimnasio convencional, es un entrenamiento muy dinámico y fluido.",
      "Con esta modalidad de trabajo se incrementa el gasto calórico, aumenta la capacidad cardiovascular, mejora la fuerza, la potencia y la flexibilidad en busca de cumplir tus objetivos.\nLos mismos se adaptan acorde al nivel; inicial y avanzado de forma progresiva garantizando tu evolución.",
    ],
  },
];
