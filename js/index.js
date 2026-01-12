function clearForm(){
    document.getElementById('contactForm').reset()
}

function saveForm(){
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message').value;
    
    let savedData = JSON.parse(localStorage.getItem('formData')) || [];
    const formData = {
        name: name,
        email: email,
        password: password,
        message: message
    };
    savedData.push(formData)
    localStorage.setItem('formData', JSON.stringify(savedData));
    alert("Formulário salvo com sucesso")
    clearForm();
}