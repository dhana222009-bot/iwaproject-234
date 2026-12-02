let totalSteps = 0;
let totalCalories = 0;
let totalMinutes = 0;

let currentUser = "";

// LOGIN
function login() {
    let name = document.getElementById("username").value.trim();
    let age = Number(document.getElementById("userAge").value);

    if (name === "" || age <= 0 || age > 120) {
        alert("Please enter a valid name and age.");
        return;
    }

    currentUser = name;

    localStorage.setItem("fitTrackUser", name);
    localStorage.setItem("fitTrackAge", age);

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainPage").style.display = "block";

    document.getElementById("welcomeUser").innerText =
        "Hello, " + name + "!";

    alert("Welcome to FitTrack!");
}

// LOGOUT
function logout() {
    localStorage.removeItem("fitTrackUser");
    localStorage.removeItem("fitTrackAge");

    location.reload();
}

// ADD STEPS
function addSteps() {
    totalSteps += 500;
    totalCalories += 20;
    totalMinutes += 5;

    updateDashboard();

    alert("500 steps added successfully!");
}

// UPDATE DASHBOARD
function updateDashboard() {
    document.getElementById("steps").innerText = totalSteps;

    document.getElementById("calories").innerText =
        totalCalories + " kcal";

    document.getElementById("activeTime").innerText =
        totalMinutes + " min";

    let percentage = Math.min((totalSteps / 10000) * 100, 100);

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("goalText").innerText =
        Math.round(percentage) + "% completed";
}

// SAVE ACTIVITY
function saveActivity() {
    let activity = document.getElementById("activityName").value.trim();
    let steps = Number(document.getElementById("activitySteps").value);

    if (activity === "" || steps <= 0) {
        alert("Please enter a valid activity and step count.");
        return;
    }

    totalSteps += steps;
    totalCalories += Math.round(steps * 0.04);
    totalMinutes += Math.max(1, Math.round(steps / 100));

    let list = document.getElementById("activityList");

    let item = document.createElement("li");
    item.innerText = activity + " - " + steps + " steps";

    list.appendChild(item);

    document.getElementById("activityName").value = "";
    document.getElementById("activitySteps").value = "";

    updateDashboard();
    alert("Your activity has been saved!");
}

// FITNESS COACH CHAT
function sendMessage() {
    let input = document.getElementById("userMessage");
    let message = input.value.trim();

    if (message === "") {
        alert("Please type a message.");
        return;
    }

    let chat = document.getElementById("chatMessages");

    let userMessage = document.createElement("p");
    userMessage.className = "user";
    userMessage.innerText = "You: " + message;

    chat.appendChild(userMessage);

    let reply = getCoachReply(message);

    let botMessage = document.createElement("p");
    botMessage.className = "bot";
    botMessage.innerText = "Coach: " + reply;

    chat.appendChild(botMessage);

    input.value = "";
    chat.scrollTop = chat.scrollHeight;
}

// COACH RESPONSES
function getCoachReply(message) {
    message = message.toLowerCase();

    if (message.includes("steps") || message.includes("walking")) {
        return "Walking regularly can support your fitness. Try setting a comfortable daily goal!";
    }

    if (message.includes("water")) {
        return "Remember to drink water regularly throughout the day.";
    }

    if (message.includes("sleep")) {
        return "A regular sleep schedule can support your overall wellbeing.";
    }

    if (message.includes("exercise")) {
        return "Choose an activity you enjoy and take breaks when needed.";
    }

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! I am your FitTrack coach. How can I help you?";
    }

    if (message.includes("goal")) {
        return "Your daily step goal is 10,000 steps. Progress at a comfortable pace!";
    }

    return "Great question! Keep building healthy habits. Remember to listen to your body.";
}

// LOAD EXISTING USER
window.onload = function() {
    let savedUser = localStorage.getItem("fitTrackUser");

    if (savedUser) {
        currentUser = savedUser;

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainPage").style.display = "block";

        document.getElementById("welcomeUser").innerText =
            "Hello, " + savedUser + "!";
    }
};

// CHART
const chartCanvas = document.getElementById("fitnessChart");

new Chart(chartCanvas, {
    type: "bar",

    data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

        datasets: [{
            label: "Steps",
            data: [3000, 4500, 5000, 4000, 6500, 7000, 5500],
            backgroundColor: "#087f5b"
        }]
    },

    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});