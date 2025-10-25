import fs from 'node:fs';

function readContacts() {
    let contacts = []; // Empty contacts array
    try {
        // Read contacts from contacts.json
        contacts = JSON.parse(fs.readFileSync("./contacts.json"));
    } catch (error) {
        // If contacts.json is missing
        if (error.code === "ENOENT") {
            console.log("No contacts file found. Starting with an empty list.");
        } else if (error instanceof SyntaxError) { // If contacts.json is corrupted or not valid JSON
            // Backup by renaming the old file to avoid losing it
            const timeStamp = new Date().toISOString().replace(/:/g, "-");
            const backupFilename = "contacts_" + timeStamp + ".json";
            console.log(`Contacts file is corrupted or not valid JSON. Backup created as ${backupFilename} Starting with an empty list.`);
            fs.renameSync("./contacts.json", backupFilename);
        } else { // Unexpected error
            console.log("Unexpected error. Starting with an empty list.")
        }
    }
    return contacts;
}

// Save contacts
function saveContacts(contacts) {
    const data = JSON.stringify(contacts, null, 4);
    fs.writeFileSync("./contacts.json", data);
}

export { readContacts, saveContacts };