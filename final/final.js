// Shared by every page of the final project. It does three small jobs.
// Each one first checks that its elements exist, because one script
// serves all five pages and some of these elements are on only one.

// 1. Phone menu (every page): the <details> element opens and closes it
//    with no script. This adds three ways to close it: Escape, moving
//    focus out of it, and clicking somewhere else.
const menu = document.querySelector("details.dropdown");

if (menu) {
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !menu.open) return;
        // Put focus back on the Menu button only if it was inside the menu.
        const focusWasInside = menu.contains(document.activeElement);
        menu.open = false;
        if (focusWasInside) menu.querySelector("summary").focus();
    });

    // Close only when focus lands on something outside the menu. Safari on
    // iPhone doesn't focus a link when it is tapped, so focus goes nowhere
    // (relatedTarget is null). Closing then would hide the link before the
    // tap reaches it. Taps outside the menu are handled by the click below.
    menu.addEventListener("focusout", (event) => {
        if (event.relatedTarget && !menu.contains(event.relatedTarget)) {
            menu.open = false;
        }
    });

    document.addEventListener("click", (event) => {
        if (!menu.contains(event.target)) menu.open = false;
    });
}

// 2. Data tables (content pages): when a table is too wide for the
//    screen, its wrapper scrolls sideways. Only then is the wrapper made
//    a named region that can take keyboard focus, so it can be scrolled
//    with the arrow keys. A table that fits is left alone.
const tableWraps = document.querySelectorAll(".table-wrap");

const markScrollingTables = () => {
    tableWraps.forEach((wrap) => {
        if (wrap.scrollWidth > wrap.clientWidth) {
            wrap.setAttribute("tabindex", "0");
            wrap.setAttribute("role", "region");
            wrap.setAttribute("aria-labelledby", wrap.querySelector("caption").id);
        } else {
            wrap.removeAttribute("tabindex");
            wrap.removeAttribute("role");
            wrap.removeAttribute("aria-labelledby");
        }
    });
};

if (tableWraps.length > 0) {
    window.addEventListener("load", markScrollingTables);
    window.addEventListener("resize", markScrollingTables);
}

// 3. Demo form (How page): checks the two required fields and writes
//    any error in words under the field. On success it shows a message
//    in the role="status" paragraph. Nothing is sent anywhere.
const demoForm = document.querySelector("#demo-form");

if (demoForm) {
    const demoStatus = document.querySelector("#demo-status");
    const nameField = demoForm.elements.name;
    const emailField = demoForm.elements.email;

    // Use the messages below instead of the browser's pop-up bubbles,
    // which disappear after a few seconds.
    demoForm.noValidate = true;

    const nameError = () => (nameField.value.trim() === "" ? "Error: enter your name." : "");

    const emailError = () => {
        if (emailField.value.trim() === "") return "Error: enter your email address.";
        if (!emailField.validity.valid) return "Error: enter an email address like sam@example.com.";
        return "";
    };

    // Shows or clears one field's error and returns true if the field is fine.
    const check = (field, message) => {
        document.querySelector(`#${field.id}-error`).textContent = message;
        field.setAttribute("aria-invalid", message === "" ? "false" : "true");
        return message === "";
    };

    demoForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const nameOk = check(nameField, nameError());
        const emailOk = check(emailField, emailError());

        if (nameOk && emailOk) {
            demoStatus.textContent = `Thanks, ${nameField.value.trim()}. This is a demo, so nothing was sent.`;
        } else {
            // Move focus to the first field with a problem, so a screen
            // reader reads its label and its error.
            demoStatus.textContent = "";
            (nameOk ? emailField : nameField).focus();
        }
    });
}
