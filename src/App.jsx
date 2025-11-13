import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      {/* Renderiza el componente Navbar arriba */}
      <Navbar />

      {/* --- Contenido Principal --- */}
      {/* - 'flex: 1' -> Este estilo hace que el 'main' crezca y ocupe todo
          el espacio vertical disponible, empujando el Footer hacia abajo.
        - 'container' y 'my-4' son clases de Bootstrap para centrar
          el contenido y darle margen vertical.
      */}
      <main className="container my-4" style={{ flex: "1" }}>
        <h1>Bienvenido a tu Aplicación</h1>
        <p>
          Este es el contenido principal de tu página. Puedes reemplazar esto
          con tus propios componentes y lógica de enrutamiento (como React
          Router).
        </p>
        <div className="alert alert-info" role="alert">
          ¡Esto es una alerta de Bootstrap funcionando en React!
        </div>
      </main>

      {/* Renderiza el componente Footer abajo */}
      <Footer />
    </div>
  );
}
