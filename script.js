const API_URL = "https://jsonplaceholder.typicode.com/users";


// Select HTML elements
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const addBtn = document.getElementById("addBtn");
const contactList = document.getElementById("contactList");
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");


// Function 1: Fetch all contact
async function loadContacts() {
try {
const response = await fetch(API_URL);
const contacts = await response.json();


displayContacts(contacts);
} catch (error) {
alert("Error loading contacts!");
}
}


// Function 2: Display contacts

function displayContacts(contacts) {
contactList.innerHTML = "";


contacts.forEach(contact => {
const li = document.createElement("li");


li.innerHTML = `
<span>${contact.name} - ${contact.phone}</span>
<div class="actions">
<button onclick="updateContact(${contact.id})">Edit</button>
<button class="delete-btn" onclick="deleteContact(${contact.id})">Delete</button>
</div>
`;


contactList.appendChild(li);
});
}
// Function 3: Add new contact
addBtn.addEventListener("click", async () => {
const name = nameInput.value;
const phone = phoneInput.value;


if (!name || !phone) {
alert("Please enter all fields");
return;
}


const newContact = { name, phone };


try {
await fetch(API_URL, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(newContact)
});


alert("Contact added successfully!");
loadContacts();
} catch (error) {
alert("Error adding contact!");
}
});
// Function 4: Update contact
async function updateContact(id) {
const newName = prompt("Enter new name:");
const newPhone = prompt("Enter new phone number:");


if (!newName || !newPhone) {
alert("Both fields required");
return;
}


try {
await fetch(`${API_URL}/${id}`, {
method: "PUT",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ name: newName, phone: newPhone })
});


alert("Contact updated!");
loadContacts();
} catch (error) {
alert("Error updating contact!");
}
}
//Function 5: Delete contact

async function deleteContact(id) {
try {
await fetch(`${API_URL}/${id}`, {
method: "DELETE"
});


alert("Contact deleted!");
loadContacts();
} catch (error) {
alert("Error deleting contact!");
}
}
// Function 6: Search contact
searchBtn.addEventListener("click", async () => {
const query = searchInput.value.toLowerCase();


try {
const response = await fetch(API_URL);
const contacts = await response.json();


const filtered = contacts.filter(c =>
c.name.toLowerCase().includes(query) ||
c.phone.includes(query)
);


displayContacts(filtered);


} catch (error) {
alert("Search failed!");
}
});


// Load contacts when page opens
loadContacts();