import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function CoachDashboard() {
  return (
    <Container className="mt-4">
      <div className="p-4 mb-4 bg-success text-white rounded">
        <h1>Dashboard Coach</h1>
        <p>Bienvenido al panel del entrenador de SportClub.</p>
      </div>

      <Row className="g-4">
        <Col md={4}>
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Mis clases</Card.Title>
              <Card.Text>
                Consulta las clases que tienes asignadas.
              </Card.Text>

              <Button
                as={Link}
                to="/coach/classes"
                variant="success"
              >
                Ver clases
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Mi horario</Card.Title>
              <Card.Text>
                Revisa tus horarios de trabajo.
              </Card.Text>

              <Button
                as={Link}
                to="/coach/schedule"
                variant="success"
              >
                Ver horario
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Mis salas</Card.Title>
              <Card.Text>
                Consulta las salas donde impartes clases.
              </Card.Text>

              <Button
                as={Link}
                to="/coach/rooms"
                variant="success"
              >
                Ver salas
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default CoachDashboard;