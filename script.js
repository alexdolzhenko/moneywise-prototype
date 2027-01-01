const balance = 18;

let goal = {
    name: "Headphones",
    target: 30,
    saved: 12
};


// Show one page and hide the others
function showPage(pageId) {
    const pages = document.querySelectorAll(".page");

    for (const page of pages) {
        page.style.display = "none";
    }

    document.getElementById(pageId).style.display = "block";

    // Highlight the current menu button
    for (const button of document.querySelectorAll("nav button")) {
        button.classList.toggle("active", button.dataset.page === pageId);
    }
}


// Check if the user can afford something
function checkPrice() {
    const price = Number(document.getElementById("price").value);
    const result = document.getElementById("priceResult");

    if (price <= 0) {
        result.textContent = "Please enter a price above £0.";
    } else if (price > balance) {
        result.textContent = "You don't have enough money for this.";
    } else {
        const left = balance - price;
        result.textContent = "Yes, you would have £" + left.toFixed(2) + " left.";
    }
}


// Add up the plan
function checkPlan() {
    const travel = Number(document.getElementById("travel").value);
    const savings = Number(document.getElementById("savings").value);
    const spending = Number(document.getElementById("spending").value);
    const result = document.getElementById("planResult");

    const left = 45 - travel - savings - spending;

    if (left < 0) {
        result.textContent = "You are over by £" + Math.abs(left).toFixed(2) + ".";
    } else {
        result.textContent = "You have £" + left.toFixed(2) + " left to plan.";
    }
}


// Give feedback on the challenge
function answer(choice) {
    const result = document.getElementById("answerResult");

    if (choice === "buy") {
        result.textContent = "You would have £12 left. Saving £10 leaves only £2.";
    } else if (choice === "save") {
        result.textContent = "You would have £10 left. Is the game still worth it?";
    } else {
        result.textContent = "Good idea. A cheaper option leaves you more money.";
    }
}


// Update the goal text and progress bar
function showGoal() {
    document.getElementById("goalText").textContent =
        goal.name + ": £" + goal.saved + " saved out of £" + goal.target;

    document.getElementById("goalBar").value = (goal.saved / goal.target) * 100;
}


// Replace the current goal with a new one
function newGoal() {
    const name = document.getElementById("goalName").value.trim();
    const target = Number(document.getElementById("goalTarget").value);
    const error = document.getElementById("goalError");

    if (name === "" || target <= 0) {
        error.textContent = "Please enter a name and a target.";
        return;
    }

    goal = { name: name, target: target, saved: 0 };
    error.textContent = "";
    showGoal();
}


// Run when the page loads
showPage("home");
showGoal();
