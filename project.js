/***********************
 ADMIN – ADD SHIP
************************/
function addShip(e) {
  e.preventDefault();

  const ships = JSON.parse(localStorage.getItem("ships")) || [];

  const ship = {
    id: sid.value,
    name: sname.value,
    from: from.value,
    to: to.value,
    capacity: cap.value,
    fare: fare.value,
    timings: timings.value
  };

  ships.push(ship);
  localStorage.setItem("ships", JSON.stringify(ships));

  alert("Ship added successfully!");
  e.target.reset();
}

/***********************
 USER – VIEW SHIPS
************************/
document.addEventListener("DOMContentLoaded", () => {
  const shipList = document.getElementById("shipList");

  if (shipList) {
    const ships = JSON.parse(localStorage.getItem("ships")) || [];

    if (ships.length === 0) {
      shipList.innerHTML = "<p>No ships available.</p>";
      return;
    }

    shipList.innerHTML = "";

    ships.forEach((ship, index) => {
      shipList.innerHTML += `
        <div class="card">
          <h3>${ship.name}</h3>
          <p><b>Ship ID:</b> ${ship.id}</p>
          <p><b>Route:</b> ${ship.from} → ${ship.to}</p>
          <p><b>Capacity:</b> ${ship.capacity}</p>
          <p><b>Fare:</b> ₹${ship.fare}</p>
          <p><b>Timings:</b> ${ship.timings}</p>
          <button class="btn" onclick="bookShip(${index})">Book</button>
        </div>
      `;
    });
  }
});

function bookShip(index) {
  const ships = JSON.parse(localStorage.getItem("ships")) || [];
  localStorage.setItem("selectedShip", JSON.stringify(ships[index]));
  window.location.href = "booking.html";
}

/***********************
 BOOKING PAGE
************************/
const bookingForm = document.getElementById("bookingForm");
const selectedShip = JSON.parse(localStorage.getItem("selectedShip"));


if (selectedShip && document.getElementById("shipDetails")) {
  shipDetails.innerHTML = `
    <h3>${selectedShip.name}</h3>
    <p>${selectedShip.from} → ${selectedShip.to}</p>
    <p>Fare: ₹${selectedShip.fare}</p>
    <p>Timing: ${selectedShip.timings}</p>
  `;
}

if (bookingForm) {
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const booking = {
      ticketId: "SHIP" + Math.floor(1000 + Math.random() * 9000),
      ship: selectedShip,
      fname: fname.value,
      lname: lname.value,
      mobile: mobile.value,
      whatsapp: whatsapp.value,
      age: age.value,
      gender: gender.value,
      date: date.value,
      time: time.value,
      status: "Confirmed"
    };

    localStorage.setItem("booking", JSON.stringify(booking));
    document.getElementById("payment").classList.remove("hidden");
  });
}

function confirmPayment() {
  window.location.href = "tickets.html";
}

/***********************
 TICKET PAGE
************************/
const ticketDetails = document.getElementById("ticketDetails");
const booking = JSON.parse(localStorage.getItem("booking"));

if (ticketDetails && booking) {
  ticketDetails.innerHTML = `
    <p><b>Ticket ID:</b> ${booking.ticketId}</p>
    <p><b>Name:</b> ${booking.fname} ${booking.lname}</p>
    <p><b>Route:</b> ${booking.ship.from} → ${booking.ship.to}</p>
    <p><b>Ship:</b> ${booking.ship.name}</p>
    <p><b>Date:</b> ${booking.date}</p>
    <p><b>Time:</b> ${booking.time}</p>
    <p><b>Status:</b> ✅ ${booking.status}</p>
  `;
}

function cancelTicket() {
  if (confirm("Cancel ticket?")) {
    localStorage.removeItem("booking");
    localStorage.removeItem("selectedShip");
    location.href = "mainpage.html";
  }
}

function logout() {
  localStorage.removeItem("selectedShip");
  location.href = "mainpage.html";
}

/***********************
 ADMIN – MODIFY SHIP
************************/
document.addEventListener("DOMContentLoaded", () => {
  const shipSelect = document.getElementById("shipSelect");

  if (shipSelect) {
    const ships = JSON.parse(localStorage.getItem("ships")) || [];
    shipSelect.innerHTML = "";

    ships.forEach((ship, index) => {
      shipSelect.innerHTML += `
        <option value="${index}">
          ${ship.name} (${ship.from} → ${ship.to})
        </option>
      `;
    });
  }
});

function loadShip() {
  const ships = JSON.parse(localStorage.getItem("ships")) || [];
  const ship = ships[shipSelect.value];

  sid.value = ship.id;
  sname.value = ship.name;
  from.value = ship.from;
  to.value = ship.to;
  cap.value = ship.capacity;
  fare.value = ship.fare;
  timings.value = ship.timings;
}

function updateShip(e) {
  e.preventDefault();

  const ships = JSON.parse(localStorage.getItem("ships")) || [];
  const index = shipSelect.value;

  ships[index] = {
    id: sid.value,
    name: sname.value,
    from: from.value,
    to: to.value,
    capacity: cap.value,
    fare: fare.value,
    timings: timings.value
  };

  localStorage.setItem("ships", JSON.stringify(ships));
  alert("Ship updated successfully!");
}

/***********************
 ADMIN – DELETE SHIP
************************/
// LOAD SHIPS IN DROPDOWN
// LOAD SHIPS IN DROPDOWN
document.addEventListener("DOMContentLoaded", () => {
  const deleteShipSelect = document.getElementById("deleteShip");

  if (deleteShipSelect) {
    const ships = JSON.parse(localStorage.getItem("ships")) || [];
    deleteShipSelect.innerHTML = "";

    ships.forEach((ship, index) => {
      deleteShipSelect.innerHTML += `
        <option value="${index}">
          ${ship.name} (${ship.from} → ${ship.to})
        </option>
      `;
    });
  }
});

// DELETE SHIP (always fetch dropdown INSIDE the function)
function deleteShip() {
  const deleteShipSelect = document.getElementById("deleteShip");
  const ships = JSON.parse(localStorage.getItem("ships")) || [];

  const index = parseInt(deleteShipSelect.value, 10);

  if (isNaN(index)) {
    alert("Please select a ship first.");
    return;
  }

  if (confirm("Are you sure you want to delete this ship?")) {
    ships.splice(index, 1);
    localStorage.setItem("ships", JSON.stringify(ships));
    alert("Ship deleted!");
    location.reload();
  }
}