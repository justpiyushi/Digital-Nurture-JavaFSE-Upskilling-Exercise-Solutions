// =========================================
// Exercise 1: JavaScript Basics & Setup
// =========================================

console.log("Welcome to the Community Portal");

window.addEventListener("load", () => {
  alert("Page Loaded Successfully!");
});

// =========================================
// Exercise 2: Data Types and Operators
// =========================================

const eventName = "Tech Meetup";
const eventDate = "2026-06-15";

let availableSeats = 50;

console.log(
  `Event: ${eventName}
     Date: ${eventDate}
     Seats: ${availableSeats}`,
);

availableSeats++;

console.log(`Seats after update: ${availableSeats}`);

// =========================================
// Exercise 3
// =========================================

const events = [
  {
    name: "Tech Meetup",
    seats: 20,
    upcoming: true,
  },
  {
    name: "Music Festival",
    seats: 0,
    upcoming: true,
  },
  {
    name: "Past Event",
    seats: 10,
    upcoming: false,
  },
];

events.forEach((event) => {
  if (event.upcoming && event.seats > 0) {
    console.log(`${event.name} is available`);
  }
});

try {
  let seats = 10;

  if (seats <= 0) {
    throw new Error("No seats available");
  }

  console.log("Registration Successful");
} catch (error) {
  console.error(error.message);
}

// =========================================
// Exercise 4
// Functions, Closures, Higher Order Functions
// =========================================

let eventList = [];

/* Add Event */

function addEvent(name, category) {
  eventList.push({
    name,
    category,
  });

  console.log(`${name} added`);
}

/* Register User */

function registerUser(userName, eventName) {
  console.log(`${userName} registered for ${eventName}`);
}

/* Filter Events */

function filterEventsByCategory(category) {
  return eventList.filter((event) => event.category === category);
}

/* Closure */

function createRegistrationTracker() {
  let totalRegistrations = 0;

  return function () {
    totalRegistrations++;

    console.log(`Total Registrations: ${totalRegistrations}`);
  };
}

const techTracker = createRegistrationTracker();

/* Higher Order Function */

function searchEvents(callback) {
  return callback(eventList);
}

/* Testing */

addEvent("Tech Meetup", "Technology");
addEvent("Music Festival", "Music");
addEvent("AI Workshop", "Technology");

registerUser("Piyush", "Tech Meetup");

techTracker();
techTracker();

console.log(filterEventsByCategory("Technology"));

const result = searchEvents((events) =>
  events.filter((event) => event.name.includes("Tech")),
);

console.log(result);

// =========================================
// Exercise 5
// Objects and Prototypes
// =========================================

class Event {
  constructor(name, category, availableSeats) {
    this.name = name;
    this.category = category;
    this.availableSeats = availableSeats;
  }
}

/* Prototype Method */

Event.prototype.checkAvailability = function () {
  if (this.availableSeats > 0) {
    console.log(`${this.name} is available`);
  } else {
    console.log(`${this.name} is full`);
  }
};

/* Create Objects */

const event1 = new Event("Tech Meetup", "Technology", 50);

const event2 = new Event("Music Festival", "Music", 0);

/* Test Prototype */

event1.checkAvailability();
event2.checkAvailability();

/* Object.entries() */

console.log(Object.entries(event1));

// =========================================
// Exercise 6
// Arrays and Methods
// =========================================

const communityEvents = ["Tech Meetup", "Music Festival", "Food Fair"];

/* push() */

communityEvents.push("Workshop on Baking");

console.log("After Push:", communityEvents);

/* filter() */

const musicEvents = [
  {
    name: "Music Festival",
    category: "Music",
  },

  {
    name: "Tech Meetup",
    category: "Technology",
  },

  {
    name: "Rock Concert",
    category: "Music",
  },
];

const filteredMusicEvents = musicEvents.filter(
  (event) => event.category === "Music",
);

console.log("Music Events:", filteredMusicEvents);

/* map() */

const eventCards = communityEvents.map((event) => `Event Card: ${event}`);

console.log(eventCards);

// =========================================
// Exercise 7
// DOM Manipulation
// =========================================

const portalEvents = ["Tech Meetup", "Music Festival", "Food Fair"];

const container = document.querySelector("#eventContainer");

portalEvents.forEach((eventName) => {
  const card = document.createElement("div");

  card.classList.add("eventCard");

  card.innerHTML = `
        <h3>${eventName}</h3>

        <button onclick="register('${eventName}')">
            Register
        </button>

        <button onclick="cancelRegistration('${eventName}')">
            Cancel
        </button>
    `;

  container.appendChild(card);
});

function register(eventName) {
  alert(`Registered for ${eventName}`);
}

function cancelRegistration(eventName) {
  alert(`Cancelled registration for ${eventName}`);
}

// =========================================
// Exercise 8
// Event Handling
// =========================================

const registerBtn = document.querySelector("#registerBtn");

const categoryFilter = document.querySelector("#categoryFilter");

const searchBox = document.querySelector("#searchBox");

const message = document.querySelector("#eventMessage");

/* onclick */

registerBtn.onclick = function () {
  message.textContent = "Event Registered Successfully!";
};

/* onchange */

categoryFilter.onchange = function () {
  message.textContent = `Selected Category: ${this.value}`;
};

/* keydown */

searchBox.addEventListener("keydown", function (event) {
  console.log(`Key Pressed: ${event.key}`);
});

// =========================================
// Exercise 9
// Promises (.then and .catch)
// =========================================

function loadEvents() {
  document.getElementById("loadingMessage").textContent = "Loading...";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())

    .then((data) => {
      document.getElementById("loadingMessage").textContent = "";

      const list = document.getElementById("eventList");

      list.innerHTML = "";

      data.slice(0, 5).forEach((item) => {
        const li = document.createElement("li");

        li.textContent = item.name;

        list.appendChild(li);
      });
    })

    .catch((error) => {
      console.error(error);

      document.getElementById("loadingMessage").textContent =
        "Failed to load data";
    });
}

// =========================================
// Async / Await Version
// =========================================

async function loadEventsAsync() {
  try {
    document.getElementById("loadingMessage").textContent = "Loading...";

    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const data = await response.json();

    const list = document.getElementById("eventList");

    list.innerHTML = "";

    data.slice(0, 5).forEach((item) => {
      const li = document.createElement("li");

      li.textContent = item.name;

      list.appendChild(li);
    });

    document.getElementById("loadingMessage").textContent = "";
  } catch (error) {
    console.error(error);

    document.getElementById("loadingMessage").textContent =
      "Failed to load data";
  }
}

// =========================================
// Exercise 10
// Modern JavaScript Features
// =========================================

/* let and const */

const portalName = "Community Event Portal";

let totalEvents = 5;

console.log(portalName);
console.log(totalEvents);

/* Default Parameters */

function createEvent(eventName = "Untitled Event", category = "General") {
  console.log(`${eventName} - ${category}`);
}

createEvent();

createEvent("Tech Meetup", "Technology");

/* Destructuring */

const eventObj = {
  name: "Music Festival",

  category: "Music",

  seats: 100,
};

const { name, category, seats } = eventObj;

console.log(name);
console.log(category);
console.log(seats);

/* Spread Operator */

const originalEvents = ["Tech Meetup", "Food Fair", "Music Festival"];

const copiedEvents = [...originalEvents];

copiedEvents.push("AI Workshop");

console.log("Original:", originalEvents);

console.log("Copied:", copiedEvents);

// =========================================
// Exercise 11
// Working with Forms
// =========================================

const registrationForm = document.querySelector("#registrationForm");

registrationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  document.getElementById("nameError").textContent = "";

  document.getElementById("emailError").textContent = "";

  const name = this.elements["name"].value;

  const email = this.elements["email"].value;

  if (name.trim() === "") {
    document.getElementById("nameError").textContent = "Name is required";

    isValid = false;
  }

  if (!email.includes("@")) {
    document.getElementById("emailError").textContent = "Enter a valid email";

    isValid = false;
  }

  if (isValid) {
    document.getElementById("confirmationMessage").textContent =
      "Registration Submitted Successfully!";
  }
});

// =========================================
// Exercise 12
// AJAX & Fetch API
// =========================================

const sendDataBtn = document.querySelector("#sendDataBtn");

sendDataBtn.addEventListener("click", sendRegistration);

function sendRegistration() {
  const responseText = document.querySelector("#serverResponse");

  responseText.textContent = "Sending data...";

  /* Simulated delay */

  setTimeout(async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: "Piyush",
            email: "piyush@example.com",
            event: "Tech Meetup",
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Request Failed");
      }

      const data = await response.json();

      console.log(data);

      responseText.textContent = "Registration sent successfully!";
    } catch (error) {
      console.error(error);

      responseText.textContent = "Failed to send registration.";
    }
  }, 2000);
}

// =========================================
// Exercise 14
// jQuery
// =========================================

$(document).ready(function () {
  $("#registerBtn").click(function () {
    alert("Event Registered using jQuery!");
  });

  $("#hideBtn").click(function () {
    $("#eventCardDemo").fadeOut();
  });

  $("#showBtn").click(function () {
    $("#eventCardDemo").fadeIn();
  });
});
