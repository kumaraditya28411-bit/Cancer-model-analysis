document.getElementById('predictionForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const radius = parseFloat(document.getElementById('radius').value);
    const texture = parseFloat(document.getElementById('texture').value);

    // Build feature list (30 values total to match model requirements)
    const featuresArray = [
        radius, texture, 122.8, 1001.0, 0.1184, 0.2776, 0.3001, 0.1471, 0.2419, 0.07871,
        1.095, 0.9053, 8.589, 153.4, 0.006399, 0.04904, 0.05373, 0.01587, 0.03003, 0.006193,
        25.38, 17.33, 184.6, 2019.0, 0.1622, 0.6656, 0.7119, 0.2654, 0.4601, 0.1189
    ];

    const resultBox = document.getElementById('resultBox');
    const predictionText = document.getElementById('predictionText');
    const confidenceText = document.getElementById('confidenceText');

    try {
        const response = await fetch('http://127.0.0.1:5000/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ features: featuresArray })
        });

        const data = await response.json();

        if (data.status === 'success') {
            resultBox.classList.remove('hidden', 'malignant', 'benign');

            if (data.prediction.includes('Malignant')) {
                resultBox.classList.add('malignant');
            } else {
                resultBox.classList.add('benign');
            }

            predictionText.innerText = `Result: ${data.prediction}`;
            confidenceText.innerText = `Confidence: ${data.confidence}`;
        }
    } catch (error) {
        alert("Could not connect to the Python backend server!");
    }
});