import promptSync from 'prompt-sync';
import { sortContacts, getSelectedIndex } from "./utils.js";
import { saveContacts } from './fileHandler.js';

const prompt = promptSync();

function viewContacts(contacts) {
    if (contacts.length === 0) {
        console.log("No contacts to display.");
        return;
    }
    sortContacts(contacts, "a-z");
    let sortingChoice = prompt("Press 's' to reverse the sorting order, or any other key to go back: ");
    if (sortingChoice.toLowerCase() === 's') {
        sortContacts(contacts, "z-a");
    }
}

function addContact(contacts) {
    while (true) {
        const name = prompt("Enter a name: ").trim();
        const email = prompt("Enter an email: ").trim();
        if (name === "" || email === "") {
            console.log("The name or email can't be empty. Try again.");
            continue;
        } // To-do: improve 
        const match = contacts.find((contact) => contact.email === email);
        if (match !== undefined) {
            console.log(`Contact already exists: Name: ${match.name}, Email: ${match.email}. Try again.`);
            continue;
        }
        console.log(`Review the entered details - Name: ${name}, Email: ${email}`);
        const saveOrCancel = prompt("Press Enter or 's' to save, or 'x' to cancel: ");
        if (saveOrCancel.toLowerCase() === 's' || saveOrCancel === "") {
            contacts.push({ name, email });
            saveContacts(contacts);
            console.log("Contact added successfully.");
        } else {
            console.log("Aborted.");
        }
        break;
    }
}

function updateContact(contacts) {
    const searchValue = prompt("Enter the current name or email of the contact: ");

    const results = searchContact(contacts, searchValue);

    const selectedIndex = getSelectedIndex(results, "update");

    console.log("You can either provide updated info for all the fields or leave the unchanged fields empty to keep the original info.");

    const newName = prompt("Enter a new name for this contact: ");
    const newEmail = prompt("Enter a new email for this contact: ");

    function updateInfo(fieldName, value) {
        if (value) {
            contacts[selectedIndex][fieldName] = value;
        }
    }

    updateInfo("name", newName);
    updateInfo("email", newEmail);
    saveContacts(contacts);

    console.log("Updated info: ", contacts[selectedIndex]);
}

function deleteContact(contacts) {
    const searchValue = prompt("Enter the name or email of the contact: ");

    const results = searchContact(contacts, searchValue);

    const selectedIndex = getSelectedIndex(results, "delete");

    contacts.splice(selectedIndex, 1);
    saveContacts(contacts);
    // To-do: Add confirmation
    console.log("Contact deleted successfully.");
}

function searchContact(contacts, searchValue) {
    let results = contacts.map((contact, index) => ({ contact, index }))
        .filter(({ contact }) => contact.name.toLowerCase().includes(searchValue.toLowerCase()) || contact.email.toLowerCase().includes(searchValue.toLowerCase()));

    if (results.length > 0) {
        console.log("Matching contacts:");
        results.forEach((item, i) => console.log(i + 1, item.contact.name, item.contact.email));
        return results;
    }
    else {
        console.log("Contact not found.")
    }
}

export {viewContacts, addContact, updateContact, deleteContact, searchContact};