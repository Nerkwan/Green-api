function getCredentials() {
    const idInstance = document.getElementById('idInstance').value;
    const apiTokenInstance = document.getElementById('apiTokenInstance').value;

    return { idInstance, apiTokenInstance };
}

function showResponse(data) {
    document.getElementById('response').value =
        JSON.stringify(data, null, 2);
}

async function getSettings() {
    const { idInstance, apiTokenInstance } = getCredentials();

    try {
        const response = await fetch(
            `https://api.green-api.com/waInstance${idInstance}/getSettings/${apiTokenInstance}`
        );

        const data = await response.json();
        showResponse(data);
    } catch (error) {
        showResponse(error);
    }
}

async function getStateInstance() {
    const { idInstance, apiTokenInstance } = getCredentials();

    try {
        const response = await fetch(
            `https://api.green-api.com/waInstance${idInstance}/getStateInstance/${apiTokenInstance}`
        );

        const data = await response.json();
        showResponse(data);
    } catch (error) {
        showResponse(error);
    }
}

async function sendMessage() {
    const { idInstance, apiTokenInstance } = getCredentials();

    const phoneNumber = document.getElementById('phoneNumber').value;
    const message = document.getElementById('messageText').value;

    try {
        const response = await fetch(
            `https://api.green-api.com/waInstance${idInstance}/sendMessage/${apiTokenInstance}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    chatId: `${phoneNumber}@c.us`,
                    message: message
                })
            }
        );

        const data = await response.json();
        showResponse(data);
    } catch (error) {
        showResponse(error);
    }
}

async function sendFileByUrl() {
    const { idInstance, apiTokenInstance } = getCredentials();

    const phoneNumber = document.getElementById('phoneNumber').value;
    const fileUrl = document.getElementById('fileUrl').value;

    try {
        const response = await fetch(
            `https://api.green-api.com/waInstance${idInstance}/sendFileByUrl/${apiTokenInstance}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    chatId: `${phoneNumber}@c.us`,
                    urlFile: fileUrl,
                    fileName: 'file'
                })
            }
        );

        const data = await response.json();
        showResponse(data);
    } catch (error) {
        showResponse(error);
    }
}
