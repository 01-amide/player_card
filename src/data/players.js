/**
 * Players Data Module
 * 
 * This module contains an array of player objects that serves as the data source
 * for the player card application. Each player object contains comprehensive
 * information about a football/soccer player including personal details, team
 * information, and performance metrics.
 * 
 * Data Structure:
 * Each player object contains the following properties:
 * - name: Player's full name (string)
 * - team: Current team/club the player represents (string)
 * - nationality: Player's country of origin (string)
 * - jerseyNumber: Player's squad number on the team (number)
 * - age: Player's current age in years (number)
 * - position: Player's field position abbreviation (string)
 *   - FW: Forward
 *   - CB: Center Back (Defender)
 *   - ST: Striker
 *   - RW: Right Winger
 * - rating: Player's skill rating out of 100 (number)
 * - imageUrl: URL to the player's profile image (string)
 * 
 * Player Profiles Included:
 * 1. Shakes - South African forward for Supa Strikas
 * 2. Skarra - Nigerian center back for Invincible United
 * 3. Ronaldo - Portuguese striker for Real Madrid
 * 4. Messi - Argentine right winger for Barcelona
 * 
 * Note: The position and rating properties are included in the data but not
 * currently displayed in the Player component UI. These could be used for
 * future enhancements like filtering, sorting, or additional display features.
 */

const players = [
    {
        // Shakes - A fictional character from Supa Strikas animated series
        name: "Shakes",
        team: "Supa Strikas",
        nationality: "South Africa",
        jerseyNumber: 10, // Traditional number for star players/playmakers
        age: 25,
        position: "FW", // Forward position
        rating: 91, // High rating indicating elite player status
        imageUrl: "https://e0.pxfuel.com/wallpapers/346/846/desktop-wallpaper-team-supa-strikas-official-disney-xd-africa.jpg",
    },

    {
        // Skarra - Another fictional character from Supa Strikas
        name: "Skarra",
        team: "Invincible United",
        nationality: "Nigeria",
        jerseyNumber: 4, // Traditional number for center backs/defenders
        age: 30,
        position: "CB", // Center Back position
        rating: 88, // High rating for a defensive player
        imageUrl: "https://assets.mycast.io/characters/160788_normal.jpg?1555595301",
    },

    {
        // Cristiano Ronaldo - Real Madrid legend and Portuguese superstar
        name: "Ronaldo",
        team: "Real Madrid",
        nationality: "Portugal",
        jerseyNumber: 7, // Iconic number 7, Ronaldo's signature number
        age: 34,
        position: "ST", // Striker position
        rating: 94, // Exceptional rating reflecting his legendary status
        imageUrl: "https://hips.hearstapps.com/hmg-prod/images/cristiano-ronaldo-of-portugal-during-the-uefa-nations-news-photo-1748359673.pjpeg?crop=0.610xw:0.917xh;0.317xw,0.0829xh&resize=640:*",
    },

    {
        // Lionel Messi - Barcelona legend and Argentine maestro
        name: "Messi",
        team: "Barcelona",
        nationality: "Argentina",
        jerseyNumber: 30, // Messi's number during his early Barcelona years
        age: 22, // Note: This appears to be from an earlier period in his career
        position: "RW", // Right Winger position
        rating: 95, // Exceptional rating, one of the highest possible
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJGM8IzFDK2R5kxNz9AwmYF854xM86gHyvgw&s",
    }
];

// Export the players array as the default export
// This allows other components to import and use this data
export default players