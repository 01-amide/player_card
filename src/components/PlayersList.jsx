import { Row } from "react-bootstrap"
import players from "../data/players"
import Player from "./Player"

const PlayersList = () => {
    return (   
        <Row>
            {players.map((player, index) => {
                return <Player {...player}/>
            })}
        </Row>
    )
}

export default PlayersList
