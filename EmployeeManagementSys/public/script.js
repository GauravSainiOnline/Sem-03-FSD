const form = document.getElementById('employeeForm');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    const response = await fetch('/add-employee', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    successMsg.innerText = result.message;

    if (result.success) {
        successMsg.style.color = 'green';
    } else {
        successMsg.style.color = 'red';
    }
});