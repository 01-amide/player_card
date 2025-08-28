/**
 * PlayersList Component
 * 
 * This component serves as a container that renders a list of all players
 * by mapping through the players data array and rendering individual Player components.
 * 
 * The component uses React Bootstrap's Row component to create a responsive grid layout
 * that will automatically wrap player cards to new rows based on the responsive breakpoints
 * defined in each Player component.
 * 
 * Data Flow:
 * - Imports the players data from the data/players.js file
 * - Maps through each player object in the array
 * - Spreads all player properties to individual Player components
 * - Renders all Player components within a Bootstrap Row for proper grid layout
 * 
 * Key Features:
 * - Responsive grid layout using Bootstrap Row component
 * - Dynamic rendering based on data array length
 * - Efficient prop spreading to pass all player data to Player components
 * - Clean separation of concerns between data, list logic, and individual player display
 */

import { Row } from "react-bootstrap"
import players from "../data/players"
import Player from "./Player"

const PlayersList = () => {
    return (   
        // Bootstrap Row component creates a flexbox container for responsive grid layout
        // This will automatically handle wrapping of Player components to new rows
        // based on the responsive breakpoints defined in each Player component
        <Row>
            {/* Map through the players array to render individual Player components */}
            {/* Each player object is spread using {...player} to pass all properties as props */}
            {/* This approach automatically passes name, team, nationality, jerseyNumber, age, imageUrl, etc. */}
            {players.map((player, index) => {
                return <Player key={index} {...player}/>
            })}
        </Row>
    )
}

export default PlayersList
