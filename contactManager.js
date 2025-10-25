import { safePrompt, sortContacts, getContactInput, getSelectedIndex } from "./utils.js";
import { readContacts, saveContacts } from './fileHandler.js';

const contacts = readContacts();

function viewContacts() {
    if (contacts.length === 0) {
        console.log("No contacts to display.");
        return;
    }
    sortContacts(contacts, "a-z");
    let sortingChoice = safePrompt("Press 's' to reverse the sorting order, or any other key to go back: ");
    if (sortingChoice.toLowerCase() === 's') {
        sortContacts(contacts, "z-a");
    }
}

function addContact() {
    while (true) {
        const { contactName, contactEmail } = getContactInput("name", "email");
        const match = contacts.find((contact) => contact.contactEmail === contactEmail);
        if (match !== undefined) {
            console.log(`Contact already exists: Name: ${match.contactName}, Email: ${match.contactEmail}. Try again.`);
            continue;
        }
        console.log(`Review the entered details - Name: ${contactName}, Email: ${contactEmail}`);
        const saveOrCancel = safePrompt("Press Enter or 's' to save, or 'x' to cancel: ");
        if (saveOrCancel.toLowerCase() === 's' || saveOrCancel === "") {
            contacts.push({ contactName, contactEmail });
            saveContacts(contacts);
            console.log("Contact added successfully.");
        } else {
            console.log("Aborted.");
        }
        break;
    }
}

function updateContact() {
    const searchValue = safePrompt("Enter the current name or email of the contact: ");

    const results = searchContact(searchValue);

    const selectedIndex = getSelectedIndex(results, "update", contacts);

    const { contactName: newName, contactEmail: newEmail } = getContactInput("updated name", "updated email");

    function updateInfo(fieldLabel, value) {
        if (value) {
            contacts[selectedIndex][fieldLabel] = value;
        }
    }

    updateInfo("contactName", newName);
    updateInfo("contactEmail", newEmail);
    saveContacts(contacts);

    console.log(`Updated info - Name: ${contacts[selectedIndex].contactName}, Email: ${contacts[selectedIndex].contactEmail}`);
}

function deleteContact() {
    const searchValue = safePrompt("Enter the name or email of the contact: ");

    const results = searchContact(searchValue);

    const selectedIndex = getSelectedIndex(results, "delete", contacts);

    const saveOrCancel = safePrompt("Press Enter or 'd' to delete, or 'x' to cancel: ");

    if (saveOrCancel.toLowerCase() === 'd' || saveOrCancel === "") {
        contacts.splice(selectedIndex, 1);
        saveContacts(contacts);
        console.log("Contact deleted successfully.");
    } else {
        console.log("Aborted.");
    }
}

function searchContact(searchValue) {
    let results = contacts.map((contact, index) => ({ contact, index }))
        .filter(({ contact }) => contact.contactName.toLowerCase().includes(searchValue.toLowerCase()) || contact.contactEmail.toLowerCase().includes(searchValue.toLowerCase()));

    if (results.length > 0) {
        console.log("Matching contacts:");
        results.forEach((item, i) => console.log(i + 1, item.contact.contactName, item.contact.contactEmail));
        return results;
    }
    else {
        console.log("Contact not found.")
    }
}

export { viewContacts, addContact, updateContact, deleteContact, searchContact };