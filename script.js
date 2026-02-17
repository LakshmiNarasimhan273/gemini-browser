document.addEventListener("DOMContentLoaded", () => {

    const API_KEY = "AIzaSyDTQbQYzIupFmiK3UGZB2TmgoU9oK4qTTY";
    // AIzaSyDdNx-OGCGjd8Pjn8l75qiQKHpXYxxrUI4

    const generateBtn = document.getElementById("askGemini");

    generateBtn.addEventListener("click", async () => {
        const input = document.getElementById('userInput').value.trim();
        const resultDiv = document.getElementById('result');

        if (!input) {
            resultDiv.innerHTML = `<div class="alert alert-info text-center fw-bold">Please Enter Some Topic</div>`;
            return;
        }

        // Your predefined prompt for definition-only
        const prompt = `
        Provide a comprehensive explanation of "${input}".
            Include:
            - Clear definition
            - Background context
            - Key facts or examples
            - Why it matters or where it's used
            - Give some web reference links
            Write at least 100 words.
        `;

        resultDiv.innerHTML = `
        <div class="d-flex justify-content-center">
        <div class="spinner-border text-primary text-center" role="status"></div>
        </div>
        ` ;

        try {
            const response = await fetch(
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + API_KEY,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        contents: [
                            { role: "user", parts: [{ text: prompt }] }
                        ]
                    })
                }
            );

            const data = await response.json();

            // Extract safe text
            const output = data?.candidates?.[0]?.content?.parts?.[0]?.text;

            resultDiv.innerText = output || "No response received.";
        }
        catch (error) {
            console.error(error);
            resultDiv.innerText = "Error calling Gemini API.";
        }
    })

})