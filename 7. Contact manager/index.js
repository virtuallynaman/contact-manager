import fs from 'node:fs';
import promptSync from 'prompt-sync';

const prompt = promptSync();

let contacts = [];

try {
    contacts = JSON.parse(fs.readFileSync("./contacts.json"));
} catch (error) {
    if (error.code === "ENOENT") {
        console.log("No contacts file found. Starting with an empty list.");
    } else if (error instanceof SyntaxError) {
        const timeStamp = new Date().toISOString().replace(/:/g, "-");
        const backupFilename = "contacts_" + timeStamp + ".json";
        console.log(`Contacts file is corrupted or not valid JSON. Backup created as ${backupFilename} Starting with an empty list.`);
        fs.renameSync("./contacts.json", backupFilename); 
    } else {
        console.log("Unexpected error. Starting with an empty list.")
    }
}

function saveContacts() {
    const data = JSON.stringify(contacts, null, 4);
    fs.writeFileSync("./contacts.json", data);
}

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

function printContacts(contacts, message) {
    console.log(`Viewing Contacts (${message}): `);
    contacts.forEach((contact, i) => console.log(i + 1, contact.name, contact.email));
}

function viewContacts() {
    if (contacts.length === 0) {
        console.log("No contacts to display.");
        return;
    }
    sortContacts("a-z");
    let sortingChoice = prompt("Press 's' to reverse the sorting order, or any other key to go back: ");
    if (sortingChoice.toLowerCase() === 's') {
        sortContacts("z-a");
    }
}

function sortContacts(sortOrder) {
    const sortedContacts = [...contacts];
    sortedContacts.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
    if (sortOrder === "z-a") {
        const reversed = sortedContacts.reverse();
        printContacts(reversed, "Z-A");
        return;
    }
    printContacts(sortedContacts, "A-Z");
}

function addContact() {
    while (true) {
        const name = prompt("Enter a name: ").trim();
        const email = prompt("Enter an email: ").trim();
        if (name === "" || email === "") {
            console.log("The name or email can't be empty. Try again.");
            continue;
        }
        const match = contacts.find((contact) => contact.email === email);
        if (match !== undefined) {
            console.log(`Contact already exists: Name: ${match.name}, Email: ${match.email}. Try again.`);
            continue;
        }
        console.log(`Review the entered details - Name: ${name}, Email: ${email}`);
        const saveOrCancel = prompt("Press Enter or 's' to save, or 'x' to cancel: ");
        if (saveOrCancel.toLowerCase() === 's' || saveOrCancel === "") {
            contacts.push({ name, email });
            saveContacts();
            console.log("Contact added successfully.");
        } else {
            console.log("Aborted.");
        }
        break;
    }
}

function getSelectedIndex(results, action) {
    let selectedIndex;

    if (results.length > 1) {
        while (true) {
            const chosenIndex = Number(prompt(`Select a contact to ${action} (S. no.): `));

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

function updateContact() {
    const searchValue = prompt("Enter the current name or email of the contact: ");

    const results = searchContact(searchValue);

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
    saveContacts();

    console.log("Updated info: ", contacts[selectedIndex]);
}

function deleteContact() {
    const searchValue = prompt("Enter the name or email of the contact: ");

    const results = searchContact(searchValue);

    const selectedIndex = getSelectedIndex(results, "delete");

    contacts.splice(selectedIndex, 1);
    saveContacts();

    console.log("Contact deleted successfully.");
}

function searchContact(searchValue) {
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

printInfo();

let exit = false;

while (!exit) {
    const choice = prompt("Enter an operation: ");
    switch (choice) {
        case '1':
            viewContacts();
            break;
        case '2':
            addContact();
            break;
        case '3':
            updateContact();
            break;
        case '4':
            deleteContact();
            break;
        case '5':
            const searchValue = prompt("Enter the name or email of the contact: ");
            searchContact(searchValue);
            break;
        case '6':
            exit = true;
            break;
        default:
            console.log("Invalid choice.");
            break;
    }
}