window.onload = function(){
    const savedData = JSON.parse(localStorage.getItem('formData')) || []
    const tableBody = document.querySelector('#dataTable tbody');
    if(savedData.length > 0){
        savedData.forEach(data => {
            const row = document.createElement('tr')

            const nameCell = document.createElement('td')
            nameCell.textContent = data.name;

            const emailCell = document.createElement('td')
            emailCell.textContent = data.email;

            const passwordCell = document.createElement('td')
            passwordCell.textContent = data.password;

            const messageCell = document.createElement('td')
            messageCell.textContent = data.message;

            row.appendChild(nameCell)
            row.appendChild(emailCell)
            row.appendChild(passwordCell)
            row.appendChild(messageCell)

            tableBody.appendChild(row)
        })
    }else{
        const row = document.createElement('tr')
        const cell = document.createElement('td')
        cell.setAttribute('colspan', 4)
        cell.textContent = 'Sem dados.'
        row.appendChild(cell)
        tableBody.appendChild(row)
    }
}