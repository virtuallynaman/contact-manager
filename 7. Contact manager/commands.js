import { addContact, deleteContact, searchContact, updateContact, viewContacts } from "./contactManager.js";
import promptSync from 'prompt-sync';

const prompt = promptSync();

function printInfo() {
    console.log("================================");
    console.log("1. View contacts (v)");
    console.log("2. Add a contact (a)");
    console.log("3. Update a contact (u)");
    console.log("4. Delete a contact (d)");
    console.log("5. Search contacts (s)");
    console.log("6. Exit (e)");
    console.log("0. Show menu (h)");
}

let exitFlag = { value: false }; 

const commands = {
    '1': viewContacts,
    'v': viewContacts,

    '2': addContact,
    'a': addContact,

    '3': updateContact,
    'u': updateContact,

    '4': deleteContact,
    'd': deleteContact,

    '5': () => {
        const searchValue = prompt("Enter the name or email of the contact: ");
        searchContact(searchValue);
    },
    's': () => {
        const searchValue = prompt("Enter the name or email of the contact: ");
        searchContact(searchValue);
    },

    '6': () => { exitFlag.value = true; },
    'e': () => { exitFlag.value = true; },

    '0': printInfo,
    'h': printInfo,
}

export { printInfo, commands, exitFlag };