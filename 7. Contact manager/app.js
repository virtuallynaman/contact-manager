import promptSync from 'prompt-sync';
import { readContacts } from "./fileHandler.js";
import { viewContacts, addContact, updateContact, deleteContact, searchContact } from "./contactManager.js";

const prompt = promptSync();

const contacts = readContacts();

function printInfo() {
    console.log("================================");
    console.log("Welcome to your contacts manager");
    console.log("================================");
    console.log("1. View contacts");
    console.log("2. Add a contact");
    console.log("3. Update a contact");
    console.log("4. Delete a contact");
    console.log("5. Search contacts");
    console.log("6. Exit");
}

printInfo();

let exit = false;

while (!exit) {
    const choice = prompt("Enter an operation: ").toLowerCase();
    switch (choice) { // To-do: Add help case
        case '1':
            viewContacts(contacts);
            break;
        case '2':
            addContact(contacts);
            break;
        case '3':
            updateContact(contacts);
            break;
        case '4':
            deleteContact(contacts);
            break;
        case '5':
            const searchValue = prompt("Enter the name or email of the contact: ");
            searchContact(contacts, searchValue);
            break;
        case '6':
            exit = true;
            break;
        default:
            console.log("Invalid choice.");
            break;
    }
}