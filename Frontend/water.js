function trackWaterIntake() {
    const input = document.getElementById("waterIntakeInput");
    const result = document.getElementById("waterResult");
    const liters = parseFloat(input.value);

    if (!Number.isFinite(liters) || liters < 0) {
        result.textContent = "Please enter a valid water intake.";
        return;
    }

    result.textContent = `${liters} liters recorded. Daily goal: 2.5 liters.`;
}
