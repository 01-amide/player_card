import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Col from "react-bootstrap/Col";

const Player = ({
        name = "Player name",
        team = "Player team",
        nationality = "Nationality",
        jerseyNumber = 1,
        age = 18,
        imageUrl = "https://thumbs.dreamstime.com/b/faceless-male-avatar-hoodie-illustration-minimalist-default-photo-placeholder-wearing-light-gray-background-ideal-377566416.jpg",
    }) => {
    return (
        <Col xs={12} sm={6} md={6} xl={3}>
            <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src={imageUrl} style={{height: "222px", width:"222px"}}/>
            <Card.Body>
                <Card.Title>{name}</Card.Title>
                <Card.Text>
                    {nationality}
                </Card.Text>
            </Card.Body>
            <ListGroup className="list-group-flush">
                <ListGroup.Item>{team}</ListGroup.Item>
                <ListGroup.Item>{jerseyNumber}</ListGroup.Item>
                <ListGroup.Item>{age}</ListGroup.Item>
            </ListGroup>
            </Card>
        </Col>
    )
}

export default Player
