const form = document.getElementById("note-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const input = document.getElementById("note-input");
    const container = document.getElementById("notes-container");

    // 1. input ki value lo
    const noteText = input.value;

    // 2. naya note element banao
    const note = document.createElement("div");
    note.classList.add("note");

    // 3. text set karo
    note.textContent = noteText;

    // 4. container mein add karo
    container.appendChild(note);

    // 5. input clear karo
    input.value = "";
});