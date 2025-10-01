function sendRequest() {
    fetch('https://localhost:3000', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            barva: 'bila'
        })
    })
    .then(response => response.json())
    .then(data => {console.log(data)})
    .catch(error => console.error);
}