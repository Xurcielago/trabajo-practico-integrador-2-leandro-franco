import "../App.css";

const Footer = () => {
  return (
    <footer className="bg-light text-center text-lg-start mt-auto">
      <div className="container p-4">
        <p>Este es el contenido de mi footer.</p>
      </div>
      <div
        className="text-center p-3"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}
      >
        © 2025 Copyright:
        <a className="text-dark" href="#">
          {" "}
          Leandro Francisco Franco Sian
        </a>
      </div>
    </footer>
  );
};

export default Footer;
