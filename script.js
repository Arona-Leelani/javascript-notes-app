// ===============================
// NOTES APP
// CRUD + SEARCH + LOCAL STORAGE
// ===============================

const noteForm = document.getElementById("noteForm");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");

const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");

const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("search");
const noteCount = document.getElementById("noteCount");
const saveBtn = document.getElementById("saveBtn");

// ===============================
// VARIABLES
// ===============================

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editId = null;

// ===============================
// SAVE TO LOCAL STORAGE
// ===============================

function saveToLocalStorage() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// ===============================
// FORMAT DATE
// ===============================

function getCurrentDate() {
    const options = {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
    };

    return new Date().toLocaleString("en-US", options);
}

// ===============================
// DISPLAY NOTES
// ===============================

function displayNotes(searchText = "") {

    notesContainer.innerHTML = "";

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchText.toLowerCase()) ||
        note.content.toLowerCase().includes(searchText.toLowerCase())
    );

    noteCount.textContent =
        `${filteredNotes.length} Note${filteredNotes.length !== 1 ? "s" : ""}`;

    if (filteredNotes.length === 0) {

        notesContainer.innerHTML = `
            <div class="empty">
                <i class="fa-solid fa-note-sticky"></i>
                <h2>No Notes Found</h2>
                <p>Create your first note or try another search.</p>
            </div>
        `;

        return;
    }

    filteredNotes.forEach(note => {

        const card = document.createElement("div");

        card.className = "note-card";

        card.innerHTML = `
            <h3>${escapeHTML(note.title)}</h3>

            <p>${escapeHTML(note.content)}</p>

            <div class="note-time">
                <strong>Last Edited:</strong><br>
                ${note.lastEdited}
            </div>

            <div class="note-actions">

                <button class="edit-btn"
                        onclick="editNote(${note.id})">

                    <i class="fa-solid fa-pen"></i>
                    Edit

                </button>

                <button class="delete-btn"
                        onclick="deleteNote(${note.id})">

                    <i class="fa-solid fa-trash"></i>
                    Delete

                </button>

            </div>
        `;

        notesContainer.appendChild(card);

    });

}

// ===============================
// ESCAPE HTML
// ===============================

function escapeHTML(text) {

    const div = document.createElement("div");

    div.innerText = text;

    return div.innerHTML;

}

// ===============================
// FORM VALIDATION
// ===============================

function validateForm() {

    let valid = true;

    titleError.textContent = "";
    contentError.textContent = "";

    if (titleInput.value.trim() === "") {

        titleError.textContent = "Title is required.";

        valid = false;
    }

    if (contentInput.value.trim() === "") {

        contentError.textContent = "Content is required.";

        valid = false;
    }

    return valid;

}

// ===============================
// ADD / UPDATE NOTE
// ===============================

noteForm.addEventListener("submit", function (e) {

    e.preventDefault();

    if (!validateForm()) return;

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (editId === null) {

        notes.unshift({

            id: Date.now(),

            title,

            content,

            lastEdited: getCurrentDate()

        });

    } else {

        notes = notes.map(note => {

            if (note.id === editId) {

                return {

                    ...note,

                    title,

                    content,

                    lastEdited: getCurrentDate()

                };

            }

            return note;

        });

        editId = null;

        saveBtn.innerHTML = `
            <i class="fa-solid fa-plus"></i>
            Add Note
        `;

    }

    saveToLocalStorage();

    noteForm.reset();

    displayNotes(searchInput.value);

});

// ===============================
// EDIT NOTE
// ===============================

function editNote(id) {

    const note = notes.find(note => note.id === id);

    if (!note) return;

    titleInput.value = note.title;

    contentInput.value = note.content;

    editId = id;

    saveBtn.innerHTML = `
        <i class="fa-solid fa-floppy-disk"></i>
        Update Note
    `;

    titleInput.focus();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

// ===============================
// DELETE NOTE
// ===============================

function deleteNote(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this note?"
    );

    if (!confirmed) return;

    notes = notes.filter(note => note.id !== id);

    saveToLocalStorage();

    displayNotes(searchInput.value);

}

// ===============================
// SEARCH
// ===============================

searchInput.addEventListener("input", function () {

    displayNotes(this.value);

});

// ===============================
// INITIAL LOAD
// ===============================

displayNotes();