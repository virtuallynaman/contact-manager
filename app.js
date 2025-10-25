import { printInfo, commands, exitApp } from './commands.js';
import { safePrompt } from './utils.js';

console.log("================================");
console.log("Welcome to your contacts manager");

printInfo();

process.on("SIGINT", () => {
    exitApp();
});



while (true) {
    const choice = safePrompt("Enter an operation (press 0 or h for help): ").toLowerCase();
    
    const action = commands[choice];

    if (action) {
        action();
    } else {
        console.log("Invalid choice.");
    }
}