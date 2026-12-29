import React from "react";
import './styles.css';
import ResponsiveImage from "../ResponsiveImage/ResponsiveImage";


const Banner = ()=>{
    
    return (
        <div id="inicio" className="conteiner">
        <ResponsiveImage name="banner" portrait="banner-portrait" sizes="100vw" priority />
        <div className="capa-superior"/>
        <p className="banner_text">¡Descubre tu potencial y alcanza tus metas con nuestros entrenamientos personalizados y grupales!</p>
        </div>
    )
}

export default Banner;