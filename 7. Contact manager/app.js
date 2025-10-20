import promptSync from 'prompt-sync';
import { printInfo, commands, exitFlag } from './commands.js';

const prompt = promptSync();

console.log("================================");
console.log("Welcome to your contacts manager");

printInfo();

while (!exitFlag.value) {
    const choice = prompt("Enter an operation (press 0 or h for help): ").trim().toLowerCase();

    const action = commands[choice];

    if (action) {
        action();
    } else {
        console.log("Invalid choice.");
    }
}