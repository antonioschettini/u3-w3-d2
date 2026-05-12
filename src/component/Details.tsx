import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Alert, Container, Image } from "react-bootstrap";
import type { Article } from "../interfaces/interfaces";
import Loading from "./Loading";

const Details = () => {
  const params = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.spaceflightnewsapi.net/v4/articles/${params.id}`)
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error(response.status.toString());
        }
      })
      .then((data: Article) => {
        setArticle(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setIsLoading(false);
        console.log("errore nel caricamento", err);
      });
  }, [params.id]);

  if (isLoading) return <Loading />;
  if (!article)
    return (
      <Alert variant="danger">
        Non è stato possibile recuperare i dettagli
      </Alert>
    );

  return (
    <Container className="text-center" fluid>
      <h1>{article.title}</h1>
      <Image
        src={article.image_url}
        fluid
        className="rounded mb-3 text-center shadow-sm"
        alt="immagine descrittiva"
      />
      <p>
        <strong>Sito:</strong>
        {article.news_site}
      </p>
      <p>
        <strong>Data:</strong>
        {new Date(article.published_at).toLocaleString()}
      </p>
      <hr />
      <p>{article.summary}</p>
      <a href={article.url} target="_blank" rel="noreferrer">
        Vai all'articolo originale
      </a>
    </Container>
  );
};

export default Details;
