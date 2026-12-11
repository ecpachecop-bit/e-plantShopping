import './AboutUs.css';
export default function AboutUs() {
  return <section className="aboutus-container" aria-labelledby="about-title">
    <p className="eyebrow">BIENVENIDO A NUESTRO VIVERO</p><h2 id="about-title">La naturaleza también<br />vive en casa.</h2>
    <p>En Paradise Nursery creemos que una planta puede transformar un espacio cotidiano en un lugar especial. Nuestro vivero reúne plantas de interior, variedades aromáticas y opciones versátiles para acompañarte en la creación de tu propio rincón verde.</p>
    <p>Explora nuestras colecciones, elige tus favoritas y prepara tu selección a tu ritmo. Queremos acercarte a la naturaleza, una planta a la vez.</p>
    <div className="about-detail"><span aria-hidden="true">✳</span><p>Pequeños cambios.<br /><strong>Espacios llenos de vida.</strong></p></div>
  </section>;
}
