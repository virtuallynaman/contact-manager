const prompt = require('prompt-sync')();

function printInfo() {
    console.log("Welcome to your contacts manager");
    console.log("================================");
    console.log("1. View contacts");
    console.log("2. Add a contact");
    console.log("3. Update a contact");
    console.log("4. Delete a contact");
    console.log("5. Search contacts");
    console.log("6. Sort in reverse alphabetical order");
    console.log("7. Exit");
}

function viewContacts() {
    console.log(contacts);
}

function addContact() {
    const name = prompt("Enter a name: ");
    const email = prompt("Enter an email: ");
    contacts.push({ name, email });
    console.log("Contact added successfully.")
}

function updateContact() {
    const searchValue = prompt("Enter the current name or email of the contact: ");
    const index = contacts.findIndex(contact => contact.name === searchValue || contact.email === searchValue);

    // const results = contacts.filter(contact => contact.name === searchValue || contact.email === searchValue);
    
    if (index !== 1) {
        console.log("Matched contact:", contacts[index]);
    } else {
        return;
    }

    console.log("You can either provide updated info for all the fields or leave the unchanged fields empty to keep the original info.");

    const newName = prompt("Enter a new name for this contact: ");
    const newEmail = prompt("Enter a new email for this contact: ");

    function updateInfo(fieldName, value) {
        if (value) {
            contacts[index][fieldName] = value;
        }
    }

    updateInfo("name", newName);
    updateInfo("email", newEmail);

    console.log("Updated info: ", contacts[index]);
}

function deleteContact() {
    const name = prompt("Enter the name of the contact: ");

    const index = contacts.findIndex(contact => contact.name === name);
    if (index !== -1) {
        contacts.splice(index, 1);
        console.log("Contact deleted successfully.");
    }
    else {
        console.log("Contact not found.")
    }
}

function searchContact() {
    const name = prompt("Enter the name of the contact: ");

    const index = contacts.findIndex(contact => contact.name === name);
    if (index !== -1) {
        console.log(contacts[index]);
    }
    else {
        console.log("Contact not found.")
    }
}

const contacts = [{ name: 'Naman', email: 'naman@gmail.com' }, { name: 'aman', email: 'naman@gmail.com' }, { name: 'man', email: 'naman@gmail.com' }, { name: 'an', email: 'naman@gmail.com' }, { name: 'n', email: 'naman@gmail.com' }];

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
            searchContact();
            break;
        case '7':
            exit = true;
            break;
        default:
            console.log("Invalid choice.");
            break;
    }
}