/* =====================================================
EGGLOG JAVASCRIPT
===================================================== */

/* =====================================================
DEMO ACCOUNT
===================================================== */

const DEMO_USERNAME = "demo";
const DEMO_PASSWORD = "egglog2026";

/* =====================================================
SENSOR DATA
===================================================== */

let sensorData = {


temperature: 25.4,

humidity: 62,

light: 18,

ammonia: 8,

sound: 48


};

let criticalEventCount = 0;

let sensorChart;

let historyChart;

/* =====================================================
DOM ELEMENTS
===================================================== */

const loginPage =
document.getElementById("loginPage");

const mainApp =
document.getElementById("mainApp");

const usernameInput =
document.getElementById("username");

const passwordInput =
document.getElementById("password");

const loginButton =
document.getElementById("loginButton");

const useDemoButton =
document.getElementById("useDemoButton");

const logoutButton =
    document.getElementById("logoutButton");

const simulateCriticalButton =
    document.getElementById("simulateCriticalButton");

/* =====================================================
LOGIN
===================================================== */

function login() {


const username =
    usernameInput.value.trim();

const password =
    passwordInput.value;


if (!username || !password) {

    Swal.fire({

        icon: "warning",

        title: "Missing Information",

        text: "Please enter your username and password."

    });

    return;

}


if (
    username !== DEMO_USERNAME ||
    password !== DEMO_PASSWORD
) {

    Swal.fire({

        icon: "error",

        title: "Invalid Login",

        text: "Please check your username and password."

    });

    return;

}


loginPage.classList.add("hidden");

mainApp.classList.remove("hidden");


updateLastUpdate();


Swal.fire({

    icon: "success",

    title: "Welcome to EggLog!",

    text:
        "You are now monitoring the layer chicken house.",

    timer: 1800,

    showConfirmButton: false

});


}

/* =====================================================
USE DEMO ACCOUNT
===================================================== */

function useDemoAccount() {


usernameInput.value =
    DEMO_USERNAME;

passwordInput.value =
    DEMO_PASSWORD;


Swal.fire({

    icon: "info",

    title: "Demo Account Loaded",

    text:
        "Click Login to access the EggLog prototype.",

    timer: 1500,

    showConfirmButton: false

});


}

/* =====================================================
SIMULATE CRITICAL EVENT
===================================================== */

function simulateCriticalEvent() {


    sensorData.temperature = 34.5;

    sensorData.humidity = 85;

    sensorData.light = 38;

    sensorData.ammonia = 25;

    sensorData.sound = 80;


    updateSensorDisplay();

    updateSensorCardStatuses();

    checkSensorConditions();

    updateLiveMonitoringChart();

    updateAlertsPage();

    updateHistoryPage();

    updateDevicesPage();

    updateLastUpdate();


    criticalEventCount++;

    const criticalEventsEl =
        document.getElementById(
            "criticalEvents"
        );

    if (criticalEventsEl) {

        criticalEventsEl.textContent =
            criticalEventCount;

    }


    addEventToList(
        "🔴 CRITICAL: Multiple environmental thresholds exceeded."
    );


    Swal.fire({

        icon: "error",

        title: "CRITICAL EVENT SIMULATED",

        html:
            "<div style=\"text-align:left; margin-top:10px;\">" +
            "<p><strong>Danger Level Monitoring Triggered</strong></p>" +
            "<ul style=\"margin-top:10px; padding-left:20px;\">" +
            "<li>🌡️ <strong>Temperature Critical:</strong> Increase ventilation and check cooling systems immediately.</li>" +
            "<li>💧 <strong>Humidity Critical:</strong> Reduce water sources and activate exhaust fans.</li>" +
            "<li>🫁 <strong>Ammonia Critical:</strong> Clean poultry housing and improve airflow.</li>" +
            "<li>🔊 <strong>Sound Critical:</strong> Inspect for predators or equipment malfunction.</li>" +
            "<li>💡 <strong>Light Warning:</strong> Adjust lighting to maintain normal cycle.</li>" +
            "</ul>" +
            "<p style=\"margin-top:10px; font-weight:bold; color:#b91c1c;\">Please attend to the chicken house immediately.</p>" +
            "</div>",

        confirmButtonText:
            "Acknowledge & Take Action",

        confirmButtonColor: "#dc2626"

    });


}

/* =====================================================
UPDATE LIVE MONITORING CHART
===================================================== */

function updateLiveMonitoringChart() {


    if (!sensorChart) {

        return;

    }


    const now =
        new Date();

    const label =
        now.toLocaleTimeString(
            [],
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );


    sensorChart.data.labels.push(label);

    sensorChart.data.datasets[0].data.push(
        sensorData.temperature
    );

    sensorChart.data.datasets[1].data.push(
        sensorData.humidity
    );


    if (sensorChart.data.labels.length > 10) {

        sensorChart.data.labels.shift();

        sensorChart.data.datasets[0].data.shift();

        sensorChart.data.datasets[1].data.shift();

    }


    sensorChart.update();


}

/* =====================================================
UPDATE ALERTS PAGE
===================================================== */

function updateAlertsPage() {


    const activeAlert =
        document.getElementById(
            "activeAlert"
        );

    if (!activeAlert) {

        return;

    }


    activeAlert.className =
        "bg-red-50 border border-red-200 rounded-xl p-6";

    activeAlert.innerHTML =
        "<h3 class=\"text-red-700 font-bold text-lg\">" +
        "🔴 Critical Event Active" +
        "</h3>" +
        "<p class=\"text-gray-600 mt-2\">" +
        "Multiple environmental thresholds have been exceeded. Immediate action is required." +
        "</p>";


}

/* =====================================================
UPDATE HISTORY PAGE
===================================================== */

function updateHistoryPage() {


    const criticalEventsEl =
        document.getElementById(
            "criticalEvents"
        );

    if (criticalEventsEl) {

        criticalEventsEl.textContent =
            criticalEventCount;

    }


    if (!historyChart) {

        return;

    }


    const dayLabel =
        "Day " +
        (historyChart.data.labels.length + 1);


    historyChart.data.labels.push(dayLabel);

    historyChart.data.datasets[0].data.push(
        1150
    );

    historyChart.data.datasets[1].data.push(
        88
    );


    if (historyChart.data.labels.length > 7) {

        historyChart.data.labels.shift();

        historyChart.data.datasets[0].data.shift();

        historyChart.data.datasets[1].data.shift();

    }


    historyChart.update();


}

/* =====================================================
UPDATE DEVICES PAGE
===================================================== */

function updateDevicesPage() {


    const deviceAlert =
        document.getElementById(
            "deviceAlert"
        );

    if (deviceAlert) {

        deviceAlert.innerHTML =
            "<div class=\"bg-red-50 border border-red-200 rounded-xl p-4 mb-4\">" +
            "<h3 class=\"text-red-700 font-bold\">🔴 Device Alert</h3>" +
            "<p class=\"text-sm text-red-600 mt-1\">" +
            "Environmental sensors report critical values. Automated responses may activate fans, vents, and alarms." +
            "</p>" +
            "</div>";

    }


    const deviceRows =
        document.querySelectorAll(
            ".device-row"
        );

    deviceRows.forEach(row => {

        const statusSpan =
            row.querySelector(
                ".device-online"
            );

        if (statusSpan) {

            statusSpan.textContent =
                "⚠ Check Required";

            statusSpan.className =
                "text-yellow-600 font-semibold";

        }

    });


}

/* =====================================================
LOGOUT
===================================================== */

function logout() {


Swal.fire({

    title: "Logout?",

    text:
        "Are you sure you want to end your session?",

    icon: "question",

    showCancelButton: true,

    confirmButtonText:
        "Yes, Logout",

    cancelButtonText:
        "Cancel"

}).then((result) => {

    if (result.isConfirmed) {

        mainApp.classList.add("hidden");

        loginPage.classList.remove("hidden");


        usernameInput.value = "";

        passwordInput.value = "";


        Swal.fire({

            icon: "success",

            title: "Logged Out",

            text:
                "You have safely logged out.",

            timer: 1500,

            showConfirmButton: false

        });

    }

});


}

/* =====================================================
PAGE NAVIGATION
===================================================== */

function showPage(pageId) {


document
    .querySelectorAll(".page")
    .forEach(page => {

        page.classList.add("hidden");

    });


document
    .getElementById(pageId)
    .classList.remove("hidden");


document
    .querySelectorAll(".nav-btn")
    .forEach(button => {

        button.classList.remove("active");

    });


const activeButton =
    document.querySelector(
        `[data-page="${pageId}"]`
    );


if (activeButton) {

    activeButton.classList.add("active");

}


}

/* =====================================================
UPDATE SENSOR DISPLAY
===================================================== */

function updateSensorDisplay() {


const temperature =
    sensorData.temperature.toFixed(1);

const humidity =
    Math.round(sensorData.humidity);

const light =
    Math.round(sensorData.light);

const ammonia =
    Math.round(sensorData.ammonia);

const sound =
    Math.round(sensorData.sound);


/* DASHBOARD */

document.getElementById(
    "temperatureValue"
).textContent =
    temperature + "°C";

document.getElementById(
    "humidityValue"
).textContent =
    humidity + "%";

document.getElementById(
    "lightValue"
).textContent =
    light + " lux";

document.getElementById(
    "ammoniaValue"
).textContent =
    ammonia + " ppm";

document.getElementById(
    "soundValue"
).textContent =
    sound + " dB";


/* LIVE MONITORING */

document.getElementById(
    "monitorTemperature"
).textContent =
    temperature + "°C";

document.getElementById(
    "monitorHumidity"
).textContent =
    humidity + "%";

document.getElementById(
    "monitorLight"
).textContent =
    light + " lux";

document.getElementById(
    "monitorAmmonia"
).textContent =
    ammonia + " ppm";

document.getElementById(
    "monitorSound"
).textContent =
    sound + " dB";

}

/* =====================================================
UPDATE SENSOR CARD STATUSES
===================================================== */

function updateSensorCardStatuses() {


    // TEMPERATURE

    const tempStatus =
        document.getElementById(
            "temperatureStatus"
        );

    if (tempStatus) {

        if (sensorData.temperature > 32) {

            tempStatus.textContent =
                "⚠ Critical";

            tempStatus.className =
                "text-red-600 text-sm mt-2";

        } else if (
            sensorData.temperature > 30
        ) {

            tempStatus.textContent =
                "⚠ Warning";

            tempStatus.className =
                "text-yellow-600 text-sm mt-2";

        } else {

            tempStatus.textContent =
                "✓ Normal";

            tempStatus.className =
                "text-green-600 text-sm mt-2";

        }

    }


    // HUMIDITY

    const humStatus =
        document.getElementById(
            "humidityStatus"
        );

    if (humStatus) {

        if (sensorData.humidity > 80) {

            humStatus.textContent =
                "⚠ Critical";

            humStatus.className =
                "text-red-600 text-sm mt-2";

        } else {

            humStatus.textContent =
                "✓ Normal";

            humStatus.className =
                "text-green-600 text-sm mt-2";

        }

    }


    // LIGHT

    const lightStatus =
        document.getElementById(
            "lightStatus"
        );

    if (lightStatus) {

        if (
            sensorData.light < 10 ||
            sensorData.light > 30
        ) {

            lightStatus.textContent =
                "⚠ Warning";

            lightStatus.className =
                "text-yellow-600 text-sm mt-2";

        } else {

            lightStatus.textContent =
                "✓ Normal";

            lightStatus.className =
                "text-green-600 text-sm mt-2";

        }

    }


    // AMMONIA

    const ammoniaStatus =
        document.getElementById(
            "ammoniaStatus"
        );

    if (ammoniaStatus) {

        if (sensorData.ammonia > 20) {

            ammoniaStatus.textContent =
                "⚠ Critical";

            ammoniaStatus.className =
                "text-red-600 text-sm mt-2";

        } else if (
            sensorData.ammonia > 10
        ) {

            ammoniaStatus.textContent =
                "⚠ Warning";

            ammoniaStatus.className =
                "text-yellow-600 text-sm mt-2";

        } else {

            ammoniaStatus.textContent =
                "✓ Safe";

            ammoniaStatus.className =
                "text-green-600 text-sm mt-2";

        }

    }


    // SOUND

    const soundStatus =
        document.getElementById(
            "soundStatus"
        );

    if (soundStatus) {

        if (sensorData.sound > 75) {

            soundStatus.textContent =
                "⚠ Critical";

            soundStatus.className =
                "text-red-600 text-sm mt-2";

        } else if (
            sensorData.sound > 60
        ) {

            soundStatus.textContent =
                "⚠ Warning";

            soundStatus.className =
                "text-yellow-600 text-sm mt-2";

        } else {

            soundStatus.textContent =
                "✓ Normal";

            soundStatus.className =
                "text-green-600 text-sm mt-2";

        }

    }


}

/* =====================================================
CHECK SENSOR CONDITIONS
===================================================== */

function checkSensorConditions() {


let critical = false;

let warning = false;


/*
   SAMPLE PROTOTYPE THRESHOLDS

   Temperature:
   Normal = 18°C - 30°C
   Warning = 30°C - 32°C
   Critical > 32°C

   Humidity:
   Normal = 50% - 70%
   Critical > 80%

   Light:
   Normal = 10 - 30 lux
   Warning outside range

   Ammonia:
   Normal < 10 ppm
   Warning 10 - 20 ppm
   Critical > 20 ppm

   Sound:
   Normal < 60 dB
   Warning 60 - 75 dB
   Critical > 75 dB
*/


if (sensorData.temperature > 32) {

    critical = true;

} else if (sensorData.temperature > 30) {

    warning = true;

}


if (sensorData.humidity > 80) {

    critical = true;

}


if (sensorData.ammonia > 20) {

    critical = true;

} else if (sensorData.ammonia > 10) {

    warning = true;

}


if (sensorData.sound > 75) {

    critical = true;

} else if (sensorData.sound > 60) {

    warning = true;

}


updateFarmCondition(
    critical,
    warning
);

updateSensorCardStatuses();


}

/* =====================================================
UPDATE FARM CONDITION
===================================================== */

function updateFarmCondition(
critical,
warning
) {


const card =
    document.getElementById(
        "farmConditionCard"
    );

const status =
    document.getElementById(
        "farmStatus"
    );

const message =
    document.getElementById(
        "farmStatusMessage"
    );


card.classList.remove(
    "condition-safe",
    "condition-warning",
    "condition-critical"
);


if (critical) {

    card.classList.add(
        "condition-critical"
    );

    status.textContent =
        "CRITICAL";

    message.textContent =
        "Immediate attention is required. An automatic response may be activated.";

}

else if (warning) {

    card.classList.add(
        "condition-warning"
    );

    status.textContent =
        "WARNING";

    message.textContent =
        "One or more environmental conditions require monitoring.";

}

else {

    card.classList.add(
        "condition-safe"
    );

    status.textContent =
        "SAFE";

    message.textContent =
        "All monitored conditions are within the normal range.";

}


}

/* =====================================================
SIMULATE SENSOR DATA
===================================================== */

function simulateSensorData() {


sensorData.temperature +=
    (Math.random() - 0.5) * 0.8;


sensorData.humidity +=
    (Math.random() - 0.5) * 2;


sensorData.light +=
    (Math.random() - 0.5) * 2;


sensorData.ammonia +=
    (Math.random() - 0.5) * 1;


sensorData.sound +=
    (Math.random() - 0.5) * 4;


/* LIMIT VALUES */

sensorData.temperature =
    Math.max(
        20,
        Math.min(
            35,
            sensorData.temperature
        )
    );


sensorData.humidity =
    Math.max(
        40,
        Math.min(
            90,
            sensorData.humidity
        )
    );


sensorData.light =
    Math.max(
        5,
        Math.min(
            40,
            sensorData.light
        )
    );


sensorData.ammonia =
    Math.max(
        2,
        Math.min(
            25,
            sensorData.ammonia
        )
    );


sensorData.sound =
    Math.max(
        30,
        Math.min(
            90,
            sensorData.sound
        )
    );


updateSensorDisplay();

checkSensorConditions();

updateLastUpdate();


}

/* =====================================================
ADD EVENT TO ALERT LIST
===================================================== */

function addEventToList(message) {


    const eventList =
        document.getElementById(
            "eventList"
        );

    if (!eventList) {

        return;

    }


    const li =
        document.createElement("li");

    li.textContent = message;

    eventList.prepend(li);


}

/* =====================================================
UPDATE LAST UPDATE TIME
===================================================== */

function updateLastUpdate() {


const now =
    new Date();


document.getElementById(
    "lastUpdate"
).textContent =
    now.toLocaleTimeString(
        [],
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );


document.getElementById(
    "lastUpdateDate"
).textContent =
    now.toLocaleDateString();


}

/* =====================================================
SENSOR CHART
===================================================== */

function initializeSensorChart() {


const canvas =
    document.getElementById(
        "sensorChart"
    );


sensorChart =
    new Chart(

        canvas,

        {

            type: "line",


            data: {

                labels: [

                    "8 AM",

                    "9 AM",

                    "10 AM",

                    "11 AM",

                    "12 PM",

                    "1 PM",

                    "2 PM"

                ],


                datasets: [

                    {

                        label:
                            "Temperature (°C)",

                        data: [

                            25,

                            25.2,

                            26,

                            27,

                            28,

                            27,

                            26

                        ],

                        borderWidth: 2,

                        tension: 0.4

                    },


                    {

                        label:
                            "Humidity (%)",

                        data: [

                            65,

                            64,

                            63,

                            62,

                            60,

                            61,

                            62

                        ],

                        borderWidth: 2,

                        tension: 0.4

                    }

                ]

            },


            options: {

                responsive: true,

                maintainAspectRatio: true,


                plugins: {

                    title: {

                        display: true,

                        text:
                            "Real-Time Environmental Monitoring"

                    }

                }

            }

        }

    );


}

/* =====================================================
HISTORY CHART
===================================================== */

function initializeHistoryChart() {


const canvas =
    document.getElementById(
        "historyChart"
    );


historyChart =
    new Chart(

        canvas,

        {

            type: "line",


            data: {

                labels: [

                    "Day 1",

                    "Day 2",

                    "Day 3",

                    "Day 4",

                    "Day 5",

                    "Day 6",

                    "Day 7"

                ],


                datasets: [

                    {

                        label:
                            "Egg Production",

                        data: [

                            1200,

                            1220,

                            1190,

                            1250,

                            1270,

                            1240,

                            1280

                        ],

                        borderWidth: 2,

                        tension: 0.4

                    },


                    {

                        label:
                            "Laying Rate (%)",

                        data: [

                            88,

                            89,

                            87,

                            90,

                            91,

                            90,

                            92

                        ],

                        borderWidth: 2,

                        tension: 0.4

                    }

                ]

            },


            options: {

                responsive: true,

                plugins: {

                    title: {

                        display: true,

                        text:
                            "Egg Production & Laying Performance"

                    }

                }

            }

        }

    );


}

/* =====================================================
NAVIGATION EVENT LISTENERS
===================================================== */

document
.querySelectorAll(".nav-btn")
.forEach(button => {


    button.addEventListener(
        "click",
        () => {

            const page =
                button.dataset.page;

            showPage(page);

        }
    );

});


/* =====================================================
BUTTON EVENT LISTENERS
===================================================== */

loginButton.addEventListener(
"click",
login
);

useDemoButton.addEventListener(
"click",
useDemoAccount
);

logoutButton.addEventListener(
    "click",
    logout
);

simulateCriticalButton.addEventListener(
    "click",
    simulateCriticalEvent
);

/* =====================================================
ENTER KEY LOGIN
===================================================== */

passwordInput.addEventListener(
"keypress",
function(event) {


    if (
        event.key === "Enter"
    ) {

        login();

    }

}


);

/* =====================================================
INITIALIZE APPLICATION
===================================================== */

document.addEventListener(
"DOMContentLoaded",
function() {


    initializeSensorChart();

    initializeHistoryChart();

    updateSensorDisplay();

    updateLastUpdate();

}


);

/* =====================================================
SIMULATED REAL-TIME MONITORING

Updates every 5 seconds.

In the actual IoT implementation,
replace this with API/WebSocket/MQTT
data received from ESP8266.
===================================================== */

setInterval(


function() {

    if (
        !mainApp.classList.contains(
            "hidden"
        )
    ) {

        simulateSensorData();

    }

},

5000


);
