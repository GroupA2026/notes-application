const STORAGE_KEY = "notes_application_notes";


// ======================================================
// GET ELEMENTS FROM HTML
// ======================================================

const notesGrid = document.getElementById("notesGrid");
const emptyState = document.getElementById("emptyState");
const noteCount = document.getElementById("noteCount");

const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");

const noteModal = document.getElementById("noteModal");
const noteForm = document.getElementById("noteForm");

const modalTitle = document.getElementById("modalTitle");

const noteIdInput = document.getElementById("noteId");
const noteTitleInput = document.getElementById("noteTitle");
const noteContentInput = document.getElementById("noteContent");

const formError = document.getElementById("formError");
const toast = document.getElementById("toast");


// ======================================================
// LOAD NOTES
// ======================================================

let notes = loadNotes();


function loadNotes() {

    try {

        const savedNotes =
            localStorage.getItem(STORAGE_KEY);

        if (!savedNotes) {

            return [];

        }

        const parsedNotes =
            JSON.parse(savedNotes);

        if (Array.isArray(parsedNotes)) {

            return parsedNotes;

        }

        return [];

    } catch (error) {

        console.error(
            "Error loading notes:",
            error
        );

        return [];
    }
}


// ======================================================
// SAVE NOTES
// ======================================================

function saveNotes() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(notes)
        );

        return true;

    } catch (error) {

        console.error(
            "Error saving notes:",
            error
        );

        showToast(
            "Unable to save notes."
        );

        return false;
    }
}


// ======================================================
// CREATE NOTE ID
// ======================================================

function createId() {

    return (
        Date.now().toString(36) +
        Math.random()
            .toString(36)
            .substring(2)
    );
}


// ======================================================
// SECURITY - ESCAPE HTML
// ======================================================

function escapeHtml(text) {

    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// ======================================================
// FORMAT DATE
// ======================================================

function formatDate(dateString) {

    const date =
        new Date(dateString);

    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return "Unknown date";

    }

    return new Intl.DateTimeFormat(
        undefined,
        {
            dateStyle: "medium",
            timeStyle: "short"
        }
    ).format(date);
}


// ======================================================
// DISPLAY NOTES
// ======================================================

function renderNotes() {

    const searchTerm =
        searchInput.value
            .trim()
            .toLowerCase();


    const filteredNotes =
        notes.filter(function(note) {

            const title =
                String(note.title)
                    .toLowerCase();

            const content =
                String(note.content)
                    .toLowerCase();


            return (
                title.includes(searchTerm) ||
                content.includes(searchTerm)
            );

        });


    // Update note count

    noteCount.textContent =
        notes.length;


    // Clear current notes

    notesGrid.innerHTML = "";


    // Search clear button

    clearSearchBtn.hidden =
        searchTerm === "";


    // ==================================================
    // NO NOTES
    // ==================================================

    if (
        filteredNotes.length === 0
    ) {

        emptyState.hidden =
            false;


        const heading =
            emptyState.querySelector(
                "h3"
            );


        const paragraph =
            emptyState.querySelector(
                "p"
            );


        if (searchTerm !== "") {

            heading.textContent =
                "No matching notes";

            paragraph.textContent =
                "Nothing matched your search.";

        } else {

            heading.textContent =
                "No notes yet";

            paragraph.textContent =
                "Create your first note to get started.";
        }


        return;
    }


    // ==================================================
    // NOTES EXIST
    // ==================================================

    emptyState.hidden =
        true;


    filteredNotes.forEach(
        function(note) {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "note-card";


            card.innerHTML = `

                <h3>
                    ${escapeHtml(note.title)}
                </h3>


                <div class="note-date">

                    Updated
                    ${formatDate(
                        note.updatedAt
                    )}

                </div>


                <p class="note-content">

                    ${escapeHtml(
                        note.content
                    )}

                </p>


                <div class="note-actions">


                    <button
                        class="small-btn edit-btn"
                        type="button"
                        data-note-id="${escapeHtml(
                            note.id
                        )}"
                    >

                        Edit

                    </button>


                    <button
                        class="small-btn delete delete-btn"
                        type="button"
                        data-note-id="${escapeHtml(
                            note.id
                        )}"
                    >

                        Delete

                    </button>


                </div>

            `;


            notesGrid.appendChild(
                card
            );

        }
    );
}


// ======================================================
// OPEN NEW NOTE
// ======================================================

function openCreateModal() {

    modalTitle.textContent =
        "Create New Note";


    noteIdInput.value =
        "";


    noteTitleInput.value =
        "";


    noteContentInput.value =
        "";


    formError.textContent =
        "";


    noteModal.hidden =
        false;


    setTimeout(
        function() {

            noteTitleInput.focus();

        },
        50
    );
}


// ======================================================
// OPEN EDIT NOTE
// ======================================================

function openEditModal(id) {

    const note =
        notes.find(
            function(item) {

                return String(
                    item.id
                ) === String(id);

            }
        );


    if (!note) {

        showToast(
            "Note not found."
        );

        return;
    }


    modalTitle.textContent =
        "Edit Note";


    noteIdInput.value =
        note.id;


    noteTitleInput.value =
        note.title;


    noteContentInput.value =
        note.content;


    formError.textContent =
        "";


    noteModal.hidden =
        false;


    setTimeout(
        function() {

            noteTitleInput.focus();

        },
        50
    );
}


// ======================================================
// CLOSE MODAL
// ======================================================

function closeModal() {

    noteModal.hidden =
        true;


    noteForm.reset();


    noteIdInput.value =
        "";


    formError.textContent =
        "";
}


// ======================================================
// VALIDATE NOTE
// ======================================================

function validateNote(
    title,
    content
) {

    if (
        title === "" &&
        content === ""
    ) {

        return (
            "Please enter a title and content."
        );
    }


    if (title === "") {

        return (
            "Please enter a note title."
        );
    }


    if (content === "") {

        return (
            "Please enter note content."
        );
    }


    return "";
}


// ======================================================
// CREATE / EDIT NOTE
// ======================================================

noteForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const title =
            noteTitleInput.value.trim();


        const content =
            noteContentInput.value.trim();


        const existingId =
            noteIdInput.value.trim();


        // Validate

        const error =
            validateNote(
                title,
                content
            );


        if (error !== "") {

            formError.textContent =
                error;

            return;
        }


        const currentTime =
            new Date().toISOString();


        // ==================================================
        // EDIT EXISTING NOTE
        // ==================================================

        if (existingId !== "") {

            const index =
                notes.findIndex(
                    function(note) {

                        return String(
                            note.id
                        ) === String(
                            existingId
                        );

                    }
                );


            if (index === -1) {

                formError.textContent =
                    "Note not found.";

                return;
            }


            notes[index].title =
                title;


            notes[index].content =
                content;


            notes[index].updatedAt =
                currentTime;


            saveNotes();


            renderNotes();


            closeModal();


            showToast(
                "Note updated successfully."
            );


            return;
        }


        // ==================================================
        // CREATE NEW NOTE
        // ==================================================

        const newNote = {

            id: createId(),

            title: title,

            content: content,

            createdAt:
                currentTime,

            updatedAt:
                currentTime

        };


        notes.unshift(
            newNote
        );


        saveNotes();


        renderNotes();


        closeModal();


        showToast(
            "Note created successfully."
        );

    }
);


// ======================================================
// EDIT AND DELETE BUTTONS
// ======================================================

notesGrid.addEventListener(
    "click",
    function(event) {

        const button =
            event.target.closest(
                "button"
            );


        if (!button) {

            return;
        }


        const id =
            button.getAttribute(
                "data-note-id"
            );


        if (!id) {

            return;
        }


        // EDIT

        if (
            button.classList.contains(
                "edit-btn"
            )
        ) {

            openEditModal(
                id
            );

            return;
        }


        // DELETE

        if (
            button.classList.contains(
                "delete-btn"
            )
        ) {

            deleteNote(
                id
            );

            return;
        }

    }
);


// ======================================================
// DELETE NOTE
// ======================================================

function deleteNote(id) {

    const note =
        notes.find(
            function(item) {

                return String(
                    item.id
                ) === String(id);

            }
        );


    if (!note) {

        showToast(
            "Note not found."
        );

        return;
    }


    // Ask for confirmation

    const confirmed =
        window.confirm(
            "Are you sure you want to delete this note?\n\n" +
            note.title
        );


    if (!confirmed) {

        return;
    }


    // Remove note

    notes =
        notes.filter(
            function(item) {

                return String(
                    item.id
                ) !== String(id);

            }
        );


    // Save updated notes

    saveNotes();


    // Refresh display

    renderNotes();


    // Show message

    showToast(
        "Note deleted successfully."
    );
}


// ======================================================
// SEARCH
// ======================================================

searchInput.addEventListener(
    "input",
    function() {

        renderNotes();

    }
);


// ======================================================
// CLEAR SEARCH
// ======================================================

clearSearchBtn.addEventListener(
    "click",
    function() {

        searchInput.value =
            "";


        renderNotes();


        searchInput.focus();

    }
);


// ======================================================
// NEW NOTE BUTTON
// ======================================================

document
    .getElementById(
        "newNoteBtn"
    )
    .addEventListener(
        "click",
        openCreateModal
    );


// ======================================================
// EMPTY STATE NEW NOTE BUTTON
// ======================================================

document
    .getElementById(
        "emptyNewNoteBtn"
    )
    .addEventListener(
        "click",
        openCreateModal
    );


// ======================================================
// CLOSE BUTTON
// ======================================================

document
    .getElementById(
        "closeModalBtn"
    )
    .addEventListener(
        "click",
        closeModal
    );


// ======================================================
// CANCEL BUTTON
// ======================================================

document
    .getElementById(
        "cancelBtn"
    )
    .addEventListener(
        "click",
        closeModal
    );


// ======================================================
// CLICK OUTSIDE MODAL
// ======================================================

noteModal.addEventListener(
    "click",
    function(event) {

        if (
            event.target ===
            noteModal
        ) {

            closeModal();

        }

    }
);


// ======================================================
// ESCAPE KEY
// ======================================================

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape" &&
            !noteModal.hidden
        ) {

            closeModal();

        }

    }
);


// ======================================================
// TOAST MESSAGE
// ======================================================

function showToast(
    message
) {

    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        showToast.timer
    );


    showToast.timer =
        setTimeout(
            function() {

                toast.classList.remove(
                    "show"
                );

            },
            2200
        );
}


// ======================================================
// START APPLICATION
// ======================================================

renderNotes();