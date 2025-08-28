/**
 * Player Component
 * 
 * This component renders an individual player card displaying player information
 * in a visually appealing card format using React Bootstrap components.
 * 
 * The component is designed to be responsive and will adapt to different screen sizes
 * using Bootstrap's responsive grid system (xs, sm, md, xl breakpoints).
 * 
 * Props:
 * - name: Player's full name (defaults to "Player name" if not provided)
 * - team: Player's current team/club (defaults to "Player team" if not provided)
 * - nationality: Player's country of origin (defaults to "Nationality" if not provided)
 * - jerseyNumber: Player's squad number (defaults to 1 if not provided)
 * - age: Player's age in years (defaults to 18 if not provided)
 * - imageUrl: URL to player's profile image (defaults to a placeholder avatar if not provided)
 * 
 * Styling Features:
 * - Fixed card width of 18rem for consistent layout
 * - Square profile image (222px x 222px) for uniform appearance
 * - Bootstrap Card component for professional card design
 * - ListGroup for organized display of player stats
 * - Responsive grid column sizing for different screen sizes
 */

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
        // Responsive grid column: 
        // - xs=12: Full width on extra small screens (mobile)
        // - sm=6: Half width on small screens (tablets)
        // - md=6: Half width on medium screens (small laptops)
        // - xl=3: Quarter width on extra large screens (desktops)
        <Col xs={12} sm={6} md={6} xl={3}>
            {/* Bootstrap Card component with fixed width for consistent layout */}
            <Card style={{ width: '18rem' }}>
                {/* Player profile image with fixed dimensions for uniform appearance */}
                {/* Using Card.Img variant="top" to position image at the top of the card */}
                <Card.Img 
                    variant="top" 
                    src={imageUrl} 
                    style={{height: "222px", width:"222px"}}
                    alt={`${name} profile photo`}
                />
                
                {/* Card body containing player's name and nationality */}
                <Card.Body>
                    {/* Player's name as the main title of the card */}
                    <Card.Title>{name}</Card.Title>
                    {/* Player's nationality displayed below the name */}
                    <Card.Text>
                        {nationality}
                    </Card.Text>
                </Card.Body>
                
                {/* List group displaying player statistics in an organized format */}
                {/* className="list-group-flush" removes borders between list items for cleaner look */}
                <ListGroup className="list-group-flush">
                    {/* Player's team/club */}
                    <ListGroup.Item>{team}</ListGroup.Item>
                    {/* Player's jersey/squad number */}
                    <ListGroup.Item>{jerseyNumber}</ListGroup.Item>
                    {/* Player's age */}
                    <ListGroup.Item>{age}</ListGroup.Item>
                </ListGroup>
            </Card>
        </Col>
    )
}

export default Player
