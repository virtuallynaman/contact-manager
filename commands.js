import { addContact, deleteContact, searchContact, updateContact, viewContacts } from "./contactManager.js";
import { safePrompt } from "./utils.js";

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

function exitApp() {
    console.log("Goodbye! 👋");
    process.exit(0);
}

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
        const searchValue = safePrompt("Enter the name or email of the contact: ");
        searchContact(searchValue);
    },
    's': () => {
        const searchValue = safePrompt("Enter the name or email of the contact: ");
        searchContact(searchValue);
    },

    '6': exitApp,
    'e': exitApp,

    '0': printInfo,
    'h': printInfo,
}

export { printInfo, exitApp, commands };