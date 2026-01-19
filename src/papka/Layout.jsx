import { Link } from 'react-router-dom';

const Layout = () => {
  const linkStyle = { color: '#00dfd8', margin: '0 20px', textDecoration: 'none', fontSize: '20px', fontWeight: 'bold' };
  return (
    <nav style={{ padding: '25px', background: '#000', borderBottom: '1px solid #222', textAlign: 'center' }}>
      <Link to="/city" style={linkStyle}>City</Link>
      <Link to="/cars" style={linkStyle}>Cars</Link>
      <Link to="/animals" style={linkStyle}>Animals</Link>
      <Link to="./kino" style={linkStyle}>Kino</Link>
    </nav>
  );
};

export default Layout;
