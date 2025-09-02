
const inputEl = document.querySelector("#name-input");
const outputEl = document.querySelector("#name-output");

inputEl.addEventListener("input", (event) => {
    let value = event.target.value;
    value = value.trim();

    if (value === "") {
        outputEl.textContent = "Anonymous";
    } else {
        outputEl.textContent = value;
    }
});


