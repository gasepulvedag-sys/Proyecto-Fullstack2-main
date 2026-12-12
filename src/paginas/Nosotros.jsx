export default function Nosotros() {
  return (
    <section className="container my-5" aria-labelledby="titulo-nosotros">
      <header className="text-center mb-5">
        <h1 id="titulo-nosotros" className="fw-bold">Sobre Level-Up Gamer</h1>
        <p className="lead text-muted">
          Tu tienda especialista en equipamiento gamer, consolas y juegos de mesa en Chile.
        </p>
      </header>

      <div className="row g-4 align-items-center mb-5">
        <article className="col-md-6">
          <h2 className="h4 fw-bold mb-3">Nuestra Misión</h2>
          <p>
            En <strong>Level-Up Gamer</strong> nacimos con el objetivo de acercar los mejores periféricos,
            consolas y artículos coleccionables a toda la comunidad gamer, ofreciendo atención personalizada,
            envíos a todo el país y productos 100% garantizados.
          </p>
          <p>
            Contamos con un equipo apasionado por los videojuegos y la tecnología, listo para asesorarte
            en cada compra.
          </p>
        </article>

        <article className="col-md-6">
          <h2 className="h4 fw-bold mb-3">Conoce nuestra comunidad</h2>
          <div className="ratio ratio-16x9 shadow rounded overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Video institucional Level-Up Gamer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </article>
      </div>
    </section>
  );
}