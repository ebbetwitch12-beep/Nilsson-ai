
function sendMessage() {
    const input = document.getElementById("message");
    const chat = document.getElementById("chat");

    if (input.value.trim() === "") return;

    const message = document.createElement("p");
    message.textContent = "YOU: " + input.value;
    chat.appendChild(message);

    const reply = document.createElement("p");
    reply.textContent = "JARVIS: Message received. AI connection pending.";
    chat.appendChild(reply);

    input.value = "";
}

async function getWeather() {
    const chatBox = document.getElementById("chat-box");

    chatBox.innerHTML += "<p>NILSSON: Retrieving weather data...</p>";

    try {
        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=57.1056&longitude=12.2508&current=temperature_2m,wind_speed_10m,weather_code&timezone=Europe%2FBerlin"
        );

        const data = await response.json();

        const temperature = data.current.temperature_2m;
        const wind = data.current.wind_speed_10m;
        const code = data.current.weather_code;

        let condition = "okänt väder";

        if (code === 0) condition = "klart";
        else if ([1, 2, 3].includes(code)) condition = "molnigt";
        else if ([45, 48].includes(code)) condition = "dimma";
        else if (code >= 51 && code <= 67) condition = "regn";
        else if (code >= 71 && code <= 77) condition = "snö";
        else if (code >= 80 && code <= 82) condition = "regnskurar";
        else if (code >= 95) condition = "åska";

        const message =
            `Vädret i Varberg: ${temperature} grader, ${condition}. Vindhastighet ${wind} kilometer i timmen.`;

        chatBox.innerHTML += `<p>NILSSON: ${message}</p>`;

        const speech = new SpeechSynthesisUtterance(message);
        speech.lang = "sv-SE";
        speech.rate = 0.9;

        speechSynthesis.speak(speech);

    } catch (error) {
        chatBox.innerHTML +=
            "<p>NILSSON: Weather connection failed.</p>";
    }
}
