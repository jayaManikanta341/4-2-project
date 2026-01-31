document.getElementById("predictionForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const age = document.getElementById("age").value;
    const bp = document.getElementById("bp").value;
    const cholesterol = document.getElementById("cholesterol").value;
    const heartRate = document.getElementById("heartRate").value;

    let riskScore = 0;

    if (age > 50) riskScore++;
    if (bp > 140) riskScore++;
    if (cholesterol > 200) riskScore++;
    if (heartRate < 100) riskScore++;

    const resultDiv = document.getElementById("result");

    if (riskScore >= 3) {
        resultDiv.innerHTML = "⚠️ High Risk of Heart Disease";
        resultDiv.style.color = "red";
    } else {
        resultDiv.innerHTML = "✅ Low Risk of Heart Disease";
        resultDiv.style.color = "green";
    }
});
