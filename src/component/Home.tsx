import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router";
import type { Article, SpaceflightResponse } from "../interfaces/interfaces";
import Loading from "./Loading";

const Home = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, SetIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.spaceflightnewsapi.net/v4/articles")
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else
          throw new Error(
            `"errore nella fetch", ${response.status.toString()}`,
          );
      })
      .then((data: SpaceflightResponse) => {
        setArticles(data.results);
        SetIsLoading(false);
      })
      .catch((err) => {
        console.log("errore nel caricamento", err);
        SetIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <Container>
      <Row>
        {articles.map((art) => (
          <Col xs={12} md={4} key={art.id} className="mb-4">
            <Card className="h-100 shadow-lg">
              <Card.Img variant="top" src={art.image_url} className="h-50" />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{art.title}</Card.Title>
                <Card.Text>
                  {new Date(art.published_at).toLocaleDateString()}
                </Card.Text>
                {/* Il bottone ci porta alla pagina del singolo articolo */}
                <div className="mt-auto">
                  <Link to={`/article/${art.id}`}>
                    <Button variant="primary" className="w-100">
                      Leggi di più
                    </Button>
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Home;
