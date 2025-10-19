import promptSync from 'prompt-sync';
const prompt = promptSync();

function printContacts(contacts, message) {
    console.log(`Viewing Contacts (${message}): `);
    contacts.forEach((contact, i) => console.log(i + 1, contact.name, contact.email));
}

function sortContacts(contacts, sortOrder) {
    const sortedContacts = [...contacts];
    sortedContacts.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
    if (sortOrder === "z-a") {
        const reversed = sortedContacts.reverse();
        printContacts(reversed, "Z-A");
        return;
    }
    printContacts(sortedContacts, "A-Z");
}

function getValidInput(field) {
    while (true) {
        const value = prompt(`Enter the ${field}: `).trim();
        if (value === "") {
            console.log(`The ${field} can't be empty. Try again.`);
            continue;
        }
        return value;
    }
}

function getContactInput() {
    const name = getValidInput("name");
    const email = getValidInput("email");
    return { name, email };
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

export { sortContacts, getContactInput, getSelectedIndex };