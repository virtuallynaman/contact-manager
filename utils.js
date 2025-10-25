import promptSync from 'prompt-sync';
const prompt = promptSync();
import { exitApp } from './commands.js';

function printContacts(contacts, message) {
    console.log(`Viewing Contacts (${message}): `);
    contacts.forEach((contact, i) => console.log(i + 1, contact.contactName, contact.contactEmail));
}

function safePrompt(message) {
    const input = prompt(message);
    if (input === null) {
        exitApp();
    }
    return input.trim();
}

function sortContacts(contacts, sortOrder) {
    const sortedContacts = [...contacts];
    sortedContacts.sort((a, b) => a.contactName.toLowerCase().localeCompare(b.contactName.toLowerCase()));
    if (sortOrder === "z-a") {
        const reversed = sortedContacts.reverse();
        printContacts(reversed, "Z-A");
        return;
    }
    printContacts(sortedContacts, "A-Z");
}

function getValidInput(fieldLabel) {
    while (true) {
        const input = safePrompt(`Enter the ${fieldLabel}: `).trim();
        if (input === "") {
            console.log(`The ${fieldLabel} can't be empty. Try again.`);
            continue;
        }
        return input;
    }
}

function getContactInput(label1, label2) {
    const contactName = getValidInput(label1);
    const contactEmail = getValidInput(label2);
    return { contactName, contactEmail };
}

function getSelectedIndex(results, action, contacts) {
    let selectedIndex;

    if (results.length > 1) {
        while (true) {
            const chosenIndex = Number(safePrompt(`Select a contact to ${action} (S. no.): `));

            if (Number.isNaN(chosenIndex) || chosenIndex < 1 || chosenIndex > results.length) {
                console.log("Please enter a valid number.");
                continue;
            }

            selectedIndex = results[chosenIndex - 1].index;

            console.log("You have selected:", contacts[selectedIndex]);

            return selectedIndex;
        }
    } else {
        selectedIndex = results[0].index;
        return selectedIndex;
    }
}

export { safePrompt, sortContacts, getContactInput, getSelectedIndex };