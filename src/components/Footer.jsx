function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {currentYear} <span>Aman Kumar Pandey</span>
        </p>
        <a href="#hero">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
