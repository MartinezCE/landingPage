import React from "react";
import "./styles.css";
import ResponsiveImage from "../ResponsiveImage/ResponsiveImage";
import useReveal from "../../hooks/useReveal";

const GridTemplate = () => {
  const gridRef = useReveal();

  return (
    <div id="entrenamientos" className="grid-container" ref={gridRef}>

      <div
      id="Personalizado"
        className="item1 grayscale hover:grayscale-0  "
        data-reveal="fade-right"
      >
        <ResponsiveImage name="fuerza2" sizes="(max-width: 768px) 150vh, 100vw" />
        <div className="capa-superior-grid" />
        <h2>Personalizado</h2>
        <div className="grid-container-text">
          <p className="text-center p-2 sm:text-lg m-2">
            Un programa diseñado específicamente para vos, teniendo en cuenta
            tus metas, nivel de condición física actual y cualquier restricción
            o lesión.
          </p>
          <p className="text-center  m-2">
            Asesoramiento individualizado de nuestros entrenadores expertos para
            asegurarte de realizar los ejercicios correctamente y maximizar tus
            resultados.
          </p>
          <p className="text-center  m-2">
            Seguimiento de tu progreso y ajustes regulares en tu plan de
            entrenamiento para garantizar que sigas avanzando hacia tus metas.
          </p>
        </div>
      </div>

      <div
      id="Grupal"
        className="item2 grayscale hover:grayscale-0 "
        data-reveal="fade-right"
      >
        <ResponsiveImage name="grupal" sizes="(max-width: 768px) 150vh, 33vw" />
        <div className="capa-superior-grid" />
        <h2>Grupal</h2>
        <div className="grid-container-text ">
          <p className="text-center p-2 sm:text-lg  m-2">
            Motivación y apoyo de un grupo de personas con objetivos similares.{" "}
          </p>
          <p className="text-center  m-2">
            Dinámicas de grupo que te mantendrán motivado/a y comprometido/a con
            tu entrenamiento.
          </p>
          <p className="text-center  m-2">
            Precios más accesibles en comparación con el entrenamiento
            personalizado individual, sin sacrificar la calidad y la atención.
          </p>
        </div>
      </div>

      <div
        id="about"
        className="item3 grayscale hover:grayscale-0 "
        data-reveal="fade-left"
      >
        <ResponsiveImage name="nano" sizes="(max-width: 768px) 100vw, 33vw" />
        <div className="capa-superior-grid" />
        <h2>Sobre mí</h2>
        <div className="grid-container-text ">
          <p className="text-center p-2 sm:text-lg m-2">
            Soy Juan Manuel Della Salla, Profesor de Educación Física, egresado
            en el I.S.C.J. <br />
            Preparador Físico y Entrenador Personal. <br />
            Me dedico a realizar rutinas diseñadas específicamente a las
            necesidades individuales de cada alumno ofreciendo una amplia
            variedad de herramientas, acompañándote en el proceso para que
            logres tu mejor versión en el entrenamiento de cuerpo completo y
            la construcción de fuerza.
          </p>
          <h2>¿Por qué elegirnos?</h2>
          <p className="text-center p-2 sm:text-lg m-2">
            Entorno amigable y motivador que te ayudará a mantener el compromiso
            y la dedicación. Flexibilidad de horarios para adaptarse a tu agenda
            ocupada. Resultados probados y testimonios de clientes satisfechos
            que han alcanzado sus metas con nuestro programa de entrenamiento.
          </p>
        </div>
      </div>

      <div
      id="StrengthTraining"
        className="item4 grayscale hover:grayscale-0"
        data-reveal="fade-up-right"
      >
        <ResponsiveImage name="fuerza" sizes="(max-width: 768px) 150vh, 67vw" />
        <div className="capa-superior-grid" />
        <h2>Strength training</h2>
        <div className="grid-container-text">
          <p className="text-center p-2 sm:text-lg m-2">
            Es un sistema de entrenamiento de fuerza y acondicionamiento basado
            en ejercicios funcionales constantemente variados de alta
            intensidad. Mejorando notablemente la capacidad cardiovascular,
            resistencia, fuerza, flexibilidad, potencia, velocidad,
            coordinación, agilidad, equilibrio y precisión.{" "}
          </p>
          <p className="text-center m-2">
            Utilizamos diversas técnicas y movimientos aplicables a la vida
            diaria que se pueden adaptar a cualquier persona, independientemente
            de su edad, sexo, capacidades o experiencia previa. Nuestro
            compromiso es trabajar en niveles de intensidad que se adapten a cada
            individuo, adaptando cargas, tiempo y volumen acorde al objetivo
            personal.
          </p>
        </div>
      </div>

      <div id="FullBody" className="item5 grayscale hover:grayscale-0 " data-reveal="flip-up">
        <ResponsiveImage name="bodyg" sizes="(max-width: 768px) 150vh, 33vw" />
        <div className="capa-superior-grid" />
        <h2>Full body</h2>
        <div className="grid-container-text fullbody sm:overflow-hidden overflow-scroll text-ellipsis">
          <p className="text-center p-2 sm:text-lg m-2">
            Entrenamientos que involucran el cuerpo en su totalidad, activando
            una gran cantidad de músculos en simultáneo; a diferencia de un
            gimnasio convencional, es un entrenamiento muy dinámico y fluido.
          </p>
          <br />
          <p className="text-center m-2">
            Con esta modalidad de trabajo se incrementa el gasto calórico,
            aumenta la capacidad cardiovascular, mejora la fuerza, la potencia y
            la flexibilidad en busca de cumplir tus objetivos. <br />
            Los mismos se adaptan acorde al nivel; inicial y avanzado de forma
            progresiva garantizando tu evolución.
          </p>
        </div>
      </div>
      
    </div>
  );
};

export default GridTemplate;
