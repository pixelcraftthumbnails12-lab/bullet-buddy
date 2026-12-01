
// =====================================
// BULLET BUDDY - COMPLETE APP SCRIPT
// =====================================

// RIDER DETAILS
const MY_BULLET_ID = "1080";
const RIDER_NAME = "Vedansh Prasher";

// PAYMENT DETAILS
const UPI_ID = "vedanshprasher27@oksbi";
const PAYEE_NAME = "Vedansh Prasher";
const FARE = 60;

// APP STATE
let selectedRoute = "";
let bookings = [];

// HTML ELEMENTS
const input = document.getElementById("bulletId");
const button = document.getElementById("checkBtn");
const result = document.getElementById("result");


// =====================================
// 1. CHECK BULLET ID
// =====================================

button.addEventListener("click", function () {

    const enteredId = input.value.trim();

    if (!/^\d{4}$/.test(enteredId)) {
        result.innerHTML = `
            <p style="color:#ff5555;margin-top:15px;">
                Enter a valid 4-digit ID.
            </p>
        `;
        return;
    }

    if (enteredId === MY_BULLET_ID) {

        result.innerHTML = `
            <div style="
                margin-top:20px;
                padding:20px;
                background:#303030;
                border-radius:12px;
            ">

                <h3 style="color:#e5a000;">
                    Bullet Found! 🏍️
                </h3>

                <p style="margin-top:12px;">
                    Rider: ${RIDER_NAME}
                </p>

                <p style="margin-top:8px;">
                    Bullet ID: ${MY_BULLET_ID}
                </p>

                <h3 style="margin-top:22px;">
                    Select Your Route
                </h3>

                <button onclick="selectRoute('Home → LPU')"
                    style="margin-top:15px;">
                    🏠 Home → LPU
                </button>

                <button onclick="selectRoute('LPU → Home')"
                    style="margin-top:12px;">
                    🎓 LPU → Home
                </button>

                <div id="paymentBox"></div>

            </div>
        `;

    } else {

        result.innerHTML = `
            <p style="color:#ff5555;margin-top:15px;">
                Bullet ID not found!
            </p>
        `;
    }

});


// =====================================
// 2. SELECT ROUTE
// =====================================

function selectRoute(route) {

    selectedRoute = route;

    document.getElementById("paymentBox").innerHTML = `

        <div style="
            margin-top:22px;
            padding:18px;
            background:#202020;
            border-radius:12px;
        ">

            <h3 style="color:#e5a000;">
                Selected Route
            </h3>

            <h2 style="margin:15px 0;">
                ${selectedRoute}
            </h2>

            <h1 style="
                color:#e5a000;
                font-size:36px;
            ">
                ₹${FARE}
            </h1>

            <p style="color:#aaa;margin:8px 0 18px;">
                Fixed fare • One-side ride
            </p>

            <button onclick="payNow()">
                Pay ₹60 using UPI
            </button>

        </div>
    `;
}


// =====================================
// 3. PAYMENT REQUEST
// =====================================

function payNow() {

    if (!selectedRoute) {
        alert("Please select a route first.");
        return;
    }

    const transactionNote =
        "Bullet Buddy - " + selectedRoute;

    const upiLink =
        "upi://pay" +
        "?pa=" + encodeURIComponent(UPI_ID) +
        "&pn=" + encodeURIComponent(PAYEE_NAME) +
        "&am=" + FARE +
        "&cu=INR" +
        "&tn=" + encodeURIComponent(transactionNote);

    // Create a demo pending booking
    const booking = {
        id: Date.now(),
        route: selectedRoute,
        amount: FARE,
        status: "Payment Pending"
    };

    bookings.push(booking);

    updateDashboard();

    // Open UPI application
    window.location.href = upiLink;
}


// =====================================
// 4. ADMIN DASHBOARD
// =====================================

function updateDashboard() {

    const totalElement =
        document.getElementById("totalBookings");

    const confirmedElement =
        document.getElementById("confirmedBookings");

    const list =
        document.getElementById("bookingList");

    if (!totalElement || !confirmedElement || !list) {
        return;
    }

    totalElement.textContent = bookings.length;

    confirmedElement.textContent =
        bookings.filter(
            booking => booking.status === "Confirmed"
        ).length;

    if (bookings.length === 0) {

        list.innerHTML = `
            <p style="color:#aaa;">
                No bookings yet.
            </p>
        `;

        return;
    }

    list.innerHTML = bookings.map((booking, index) => `

        <div style="
            background:#303030;
            padding:15px;
            margin-bottom:12px;
            border-radius:10px;
        ">

            <h3 style="color:#e5a000;">
                Booking #${index + 1}
            </h3>

            <p style="margin-top:8px;">
                Route: ${booking.route}
            </p>

            <p>
                Amount: ₹${booking.amount}
            </p>

            <p>
                Status:
                <span style="color:#ffb74d;">
                    ${booking.status}
                </span>
            </p>

        </div>

    `).join("");
}


// =====================================
// 5. INITIALIZE DASHBOARD
// =====================================

updateDashboard();

console.log("Bullet Buddy is running!");
