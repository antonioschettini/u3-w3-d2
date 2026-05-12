import { Navbar, Container } from "react-bootstrap";
import { Link } from "react-router";

const Mynavbar = () => {
  return (
    <Navbar bg="dark" variant="dark" className="mb-4 border-bottom">
      <Container>
        <Link to="/" className="navbar-brand">
          Space News
        </Link>
      </Container>
    </Navbar>
  );
};

export default Mynavbar;
