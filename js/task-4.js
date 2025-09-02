
const registerForm = document.querySelector(".login-form");

registerForm.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    const { email, password } = form.elements;

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();


    if (emailValue === "" || passwordValue === "") {
        return alert('All form fields must be filled in')
    }

    const formData = {
        email: emailValue,
        password: passwordValue
    }

    console.log(formData);

    form.reset();
}
