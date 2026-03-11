// Slide animation
document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("slide-in");
});

document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        let target = this.href;
        document.body.classList.remove("slide-in");
        document.body.classList.add("slide-out");
        setTimeout(() => {
            window.location.href = target;
        }, 500);
    });
});

// Show weekly / monthly options
document.addEventListener("DOMContentLoaded", function () {

    const frequency = document.getElementById("frequency");
    if (!frequency) return;

    const weekdayContainer = document.getElementById("weekdayContainer");
    const monthlyContainer = document.getElementById("monthlyContainer");
    const timesInput = document.getElementById("times");
    const timeContainer = document.getElementById("timeContainer");

    frequency.addEventListener("change", function () {

        weekdayContainer.style.display = "none";
        monthlyContainer.style.display = "none";

        if (this.value === "Weekly") {
            weekdayContainer.style.display = "block";
        }

        if (this.value === "Monthly") {
            monthlyContainer.style.display = "block";
        }

    });

    timesInput.addEventListener("input", function () {

        timeContainer.innerHTML = "";
        let count = this.value;

        for (let i = 0; i < count; i++) {

            let timeInput = document.createElement("input");
            timeInput.type = "time";
            timeInput.required = true;

            timeContainer.appendChild(timeInput);
        }

    });

});

// Add medicine
function addMedicine() {

    let name = document.getElementById("medName").value.trim();
    let frequency = document.getElementById("frequency").value;
    let times = document.getElementById("times").value;

    let selectedDays = [];
    document.querySelectorAll("#weekdayContainer input:checked")
        .forEach(cb => selectedDays.push(cb.value));

    let monthDate = document.getElementById("monthDate") ?
        document.getElementById("monthDate").value : "";

    let timeInputs = document.querySelectorAll("#timeContainer input");
    let timings = [];

    for (let input of timeInputs) {
        if (input.value === "") {
            alert("Please select all timing fields.");
            return;
        }
        timings.push(input.value);
    }

    // Validation
    if (name === "") {
        alert("Please enter medicine name.");
        return;
    }

    if (frequency === "") {
        alert("Please select frequency.");
        return;
    }

    if (times === "" || times <= 0) {
        alert("Please enter how many times medicine should be taken.");
        return;
    }

    if (timings.length !== Number(times)) {
        alert("Please fill all timing fields.");
        return;
    }

    if (frequency === "Weekly" && selectedDays.length === 0) {
        alert("Please select at least one weekday.");
        return;
    }

    if (frequency === "Monthly" && monthDate === "") {
        alert("Please enter the date of the month.");
        return;
    }

    // 🔹 Find next medicine number (med1, med2, med3)
    database.ref("medicines").once("value", function(snapshot) {

        let data = snapshot.val();
        let count = data ? Object.keys(data).length : 0;

        let medID = "med" + (count + 1);

        database.ref("medicines/" + medID).set({
            name: name,
            frequency: frequency,
            days: selectedDays,
            date: monthDate,
            times: timings
        });

    });

    // Clear form
    document.getElementById("medName").value = "";
    document.getElementById("frequency").value = "";
    document.getElementById("times").value = "";
    document.getElementById("timeContainer").innerHTML = "";
}

// Read medicines from Firebase
database.ref("medicines").on("value", function(snapshot) {

    const data = snapshot.val();
    const list = document.getElementById("medicineList");

    list.innerHTML = "";

    if (!data) return;

    for (let id in data) {

        let med = data[id];

        let div = document.createElement("div");
        div.className = "medicine-card";

        div.innerHTML = `
            <strong>${med.name}</strong><br>
            Frequency: ${med.frequency}<br>
            ${med.days && med.days.length ? "Days: " + med.days.join(", ") + "<br>" : ""}
            ${med.date ? "Date: " + med.date + "<br>" : ""}
            Timings: ${med.times.join(", ")}
            <br><br>
            <button onclick="deleteMedicine('${id}')">Delete</button>
        `;

        list.appendChild(div);
    }

});

// Delete medicine
function deleteMedicine(id) {

    database.ref("medicines/" + id).remove();

}