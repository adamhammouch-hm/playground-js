const resetBtn = document.getElementById("reset-btn")
const addBtn = document.getElementById("add-btn")
addBtn.setAttribute("disabled", "")

const viderForm = () => {
    cne.value = ""
    firstname.value = ""
    lastname.value = ""
    dob.value = ""
    // Reset styles and messages
    ;[cne, firstname, lastname, dob].forEach(input => {
        input.classList.remove("error", "valid")
    })
    document.getElementById("message-cne").textContent = ""
    document.getElementById("message-firstname").textContent = ""
    document.getElementById("message-lastname").textContent = ""
    document.getElementById("message-dob").textContent = ""
    addBtn.setAttribute("disabled", "")
}

const checkAllValid = () => {
    const allValid = [cne, firstname, lastname, dob].every(input =>
        input.classList.contains("valid")
    )
    if (allValid) {
        addBtn.removeAttribute("disabled")
    } else {
        addBtn.setAttribute("disabled", "")
    }
}

cne.addEventListener('input', () => {
    if (cne.value.length > 0 && cne.value.length != 8) {
        cne.classList.add("error")
        cne.classList.remove("valid")
        document.getElementById("message-cne").textContent = "CNE must be exactly 8 characters"
    } else if (cne.value.length === 0) {
        cne.classList.remove("error", "valid")
        document.getElementById("message-cne").textContent = ""
    } else {
        cne.classList.remove("error")
        cne.classList.add("valid")
        document.getElementById("message-cne").textContent = ""
    }
    checkAllValid()
})

firstname.addEventListener('input', () => {
    if (firstname.value.length > 0 && firstname.value.length < 3) {
        firstname.classList.add("error")
        firstname.classList.remove("valid")
        document.getElementById("message-firstname").textContent = "First name must be at least 3 characters"
    } else if (firstname.value.length === 0) {
        firstname.classList.remove("error", "valid")
        document.getElementById("message-firstname").textContent = ""
    } else {
        firstname.classList.remove("error")
        firstname.classList.add("valid")
        document.getElementById("message-firstname").textContent = ""
    }
    checkAllValid()
})

lastname.addEventListener('input', () => {
    if (lastname.value.length > 0 && lastname.value.length < 4) {
        lastname.classList.add("error")
        lastname.classList.remove("valid")
        document.getElementById("message-lastname").textContent = "Last name must be at least 4 characters"
    } else if (lastname.value.length === 0) {
        lastname.classList.remove("error", "valid")
        document.getElementById("message-lastname").textContent = ""
    } else {
        lastname.classList.remove("error")
        lastname.classList.add("valid")
        document.getElementById("message-lastname").textContent = ""
    }
    checkAllValid()
})

dob.addEventListener('input', () => {
    const year = new Date(dob.value).getFullYear()
    if (dob.value && year >= 2010) {
        dob.classList.add("error")
        dob.classList.remove("valid")
        document.getElementById("message-dob").textContent = "Date of birth must be before 2010"
    } else if (!dob.value) {
        dob.classList.remove("error", "valid")
        document.getElementById("message-dob").textContent = ""
    } else {
        dob.classList.remove("error")
        dob.classList.add("valid")
        document.getElementById("message-dob").textContent = ""
    }
    checkAllValid()
})

resetBtn.addEventListener('click', () => {
    viderForm()
})

addBtn.addEventListener('click', function () {
    const student = {
        cne: cne.value,
        firstName: firstname.value,
        lastName: lastname.value,
        dateOfBirth: dob.value
    }
    addStudentToTable2(student)
    viderForm()
})