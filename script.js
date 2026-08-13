let activities =
    JSON.parse(localStorage.getItem("fitnessActivities")) || [];

const fitnessForm = document.getElementById("fitnessForm");

const stepsDisplay =
    document.getElementById("stepsDisplay");

const caloriesDisplay =
    document.getElementById("caloriesDisplay");

const workoutDisplay =
    document.getElementById("workoutDisplay");

const activityList =
    document.getElementById("activityList");

const clearData =
    document.getElementById("clearData");


/* =========================
   SAVE DATA
========================= */

function saveData() {
    localStorage.setItem(
        "fitnessActivities",
        JSON.stringify(activities)
    );
}


/* =========================
   UPDATE DASHBOARD
========================= */

function updateDashboard() {

    let totalSteps = 0;
    let totalCalories = 0;
    let totalWorkout = 0;

    activities.forEach(activity => {

        totalSteps += Number(activity.steps);
        totalCalories += Number(activity.calories);
        totalWorkout += Number(activity.duration);

    });

    stepsDisplay.textContent =
        totalSteps.toLocaleString();

    caloriesDisplay.textContent =
        totalCalories.toLocaleString();

    workoutDisplay.textContent =
        totalWorkout;


    updateProgress(
        "steps",
        totalSteps,
        10000
    );

    updateProgress(
        "calories",
        totalCalories,
        500
    );

    updateProgress(
        "workout",
        totalWorkout,
        60
    );
}


/* =========================
   PROGRESS BARS
========================= */

function updateProgress(type, value, goal) {

    let percentage =
        Math.min((value / goal) * 100, 100);

    document.getElementById(
        `${type}Progress`
    ).style.width = percentage + "%";

    document.getElementById(
        `${type}Percent`
    ).textContent =
        Math.round(percentage) + "%";
}


/* =========================
   DISPLAY ACTIVITIES
========================= */

function displayActivities() {

    if (activities.length === 0) {

        activityList.innerHTML =
            `<p class="empty">
                No activities added yet.
            </p>`;

        return;
    }

    activityList.innerHTML = "";

    activities.forEach((activity, index) => {

        const card =
            document.createElement("div");

        card.className = "activity-card";

        card.innerHTML = `
            <div>
                <h3>🏃 ${activity.exercise}</h3>

                <p>
                    👟 ${activity.steps} steps
                    &nbsp; | &nbsp;
                    🔥 ${activity.calories} kcal
                    &nbsp; | &nbsp;
                    ⏱️ ${activity.duration} min
                </p>
            </div>

            <button
                class="delete-btn"
                onclick="deleteActivity(${index})">
                Delete
            </button>
        `;

        activityList.appendChild(card);

    });
}


/* =========================
   ADD ACTIVITY
========================= */

fitnessForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const exercise =
            document.getElementById(
                "exerciseType"
            ).value;

        const steps =
            document.getElementById(
                "steps"
            ).value;

        const duration =
            document.getElementById(
                "duration"
            ).value;

        const calories =
            document.getElementById(
                "calories"
            ).value;


        const activity = {

            exercise: exercise,

            steps: Number(steps),

            duration: Number(duration),

            calories: Number(calories),

            date: new Date().toLocaleDateString()

        };


        activities.push(activity);

        saveData();

        updateDashboard();

        displayActivities();

        fitnessForm.reset();

    }
);


/* =========================
   DELETE ACTIVITY
========================= */

function deleteActivity(index) {

    activities.splice(index, 1);

    saveData();

    updateDashboard();

    displayActivities();

}


/* =========================
   CLEAR ALL DATA
========================= */

clearData.addEventListener(
    "click",
    function() {

        if (activities.length === 0) {
            return;
        }

        const confirmDelete =
            confirm(
                "Are you sure you want to clear all fitness data?"
            );

        if (!confirmDelete) {
            return;
        }

        activities = [];

        saveData();

        updateDashboard();

        displayActivities();

    }
);


/* =========================
   INITIAL LOAD
========================= */

updateDashboard();

displayActivities();