import { Spinner, Container } from "react-bootstrap";

const Loading = () => (
  <Container className="d-flex justify-content-center my-5">
    <Spinner animation="border" role="status" variant="primary">
      <span className="visually-hidden">Caricamento...</span>
    </Spinner>
  </Container>
);

export default Loading;
