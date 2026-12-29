const LOCAL_PART_REGEX =
    /^(?=.{1,254}$)(?=.{1,64}@)(?!.*\.\.)[a-zA-Z0-9](?:[a-zA-Z0-9._-]*[a-zA-Z0-9])?@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;

const form = document.getElementById("form");
const successMsg = document.getElementById("success-msg");
const successMsgButton = document.getElementById("success-msg__button");
const strong = document.getElementById("success-msg__strong");
const errorText = document.getElementById("form__email-label-error");
const textInput = document.getElementById("form__text-input");

const array = [form, successMsg];
successMsgButton.addEventListener("click", toggle);

form.addEventListener("submit", (event) => {
    event.preventDefault()
    const value = textInput.value.trim().toLowerCase();
    if (LOCAL_PART_REGEX.test(value)) {
        toggle();
        strong.textContent = value;
        errorText.textContent = "";
    }
    else {
        errorText.textContent = "Valid email required";
        textInput.dataset.error = "true";
    }
});

function toggle() {
    for (const item of array) {
        const currentState = item.dataset.display;
        item.dataset.display = currentState === "show" ? "hide" : "show";
        textInput.dataset.error = "false";
    }
}