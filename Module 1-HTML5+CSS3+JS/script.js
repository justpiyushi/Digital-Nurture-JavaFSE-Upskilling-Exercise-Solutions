function validatePhone() {
  let phone = document.getElementById("phone").value;

  if (!/^\d{10}$/.test(phone)) {
    alert("Enter a valid 10-digit phone number");
  }
}

function showFee() {
  let eventType = document.getElementById("eventType").value;

  localStorage.setItem("preferredEvent", eventType);

  sessionStorage.setItem("currentEvent", eventType);

  let fee = document.getElementById("eventFee");

  switch (eventType) {
    case "Tech Meetup":
      fee.textContent = "Fee: ₹500";
      break;

    case "Music Festival":
      fee.textContent = "Fee: ₹1000";
      break;

    case "Food Fair":
      fee.textContent = "Fee: ₹300";
      break;

    default:
      fee.textContent = "";
  }
}

function submitMessage() {
  alert("Registration Submitted Successfully!");
}

function enlargeImage() {
  let image = document.getElementById("specialImage");

  if (image.style.width === "500px") {
    image.style.width = "250px";
  } else {
    image.style.width = "500px";
  }
}

function countCharacters() {
  let text = document.getElementById("message").value;

  document.getElementById("charCount").textContent = text.length;
}

function videoReady() {
  document.getElementById("videoStatus").textContent = "Video ready to play";
}

window.onbeforeunload = function () {
  let name = document.getElementById("name").value;

  if (name.trim() !== "") {
    return "Your form is not fully submitted.";
  }
};

window.addEventListener("load", function () {
  let savedEvent = localStorage.getItem("preferredEvent");

  if (savedEvent) {
    document.getElementById("eventType").value = savedEvent;

    showFee();
  }
});

function clearPreferences() {
  localStorage.clear();

  sessionStorage.clear();

  alert("Preferences Cleared!");

  document.getElementById("eventType").value = "";

  document.getElementById("eventFee").textContent = "";
}

function findLocation() {
  if (!navigator.geolocation) {
    document.getElementById("locationResult").textContent =
      "Geolocation is not supported.";

    return;
  }

  navigator.geolocation.getCurrentPosition(showPosition, showError, {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0,
  });
}

function showPosition(position) {
  let latitude = position.coords.latitude;

  let longitude = position.coords.longitude;

  document.getElementById("locationResult").innerHTML = `
            Latitude: ${latitude}
            <br>
            Longitude: ${longitude}
            `;
}

function showError(error) {
  let message = "";

  switch (error.code) {
    case error.PERMISSION_DENIED:
      message = "Location permission denied.";
      break;

    case error.POSITION_UNAVAILABLE:
      message = "Location unavailable.";
      break;

    case error.TIMEOUT:
      message = "Request timed out.";
      break;

    default:
      message = "Unknown error occurred.";
  }

  document.getElementById("locationResult").textContent = message;
}
