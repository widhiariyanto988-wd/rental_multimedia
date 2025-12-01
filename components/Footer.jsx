export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Voawsh Asia</h3>
            <p>Rental Multimedia Profesional</p>
          </div>
          <div className="footer-text">
            <p>&copy; {currentYear} Voawsh Asia. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
