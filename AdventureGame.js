const readline = require("readline-sync");
/*
Adventure Game
This game will be a text-based game where the player will be able
to make choices that affect nodethe outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/

// Display the game title
console.log("Welcome to the Adventure Game");

// Add a welcome message
console.log("Prepare yourself for an epic journey!");
let playerName = "Pedro";
let playerHealth = 100;
let playerGold = 20;
let location = "Village";
let gameRunning = true;
let inventory = [];
// Create variables for player stats

playerName = readline.question("\nWhats your name?");
console.log("\nHola" + " " + playerName + "!");
console.log("Starting Gold: " + playerGold + "gold");