// ===== START: Current Date Time =====
var liveDateTime = document.getElementById("liveDateTime");

if (liveDateTime) {
  var updateDateTime = function () {
    liveDateTime.textContent = new Date().toLocaleString();
  };
  updateDateTime();
  setInterval(updateDateTime, 1000);
}
// ===== END: Current Date Time =====

// ===== START: Reservation Summary =====
var reservationForm = document.getElementById("reservationForm");

if (reservationForm) {
  reservationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var val = function (id) {
      var el = document.getElementById(id);
      return el ? el.value : "";
    };

    var summary =
      "Name: " + val("resName") +
      "\nEmail: " + val("resEmail") +
      "\nPhone: " + val("resPhone") +
      "\nGuests: " + val("resGuests") +
      "\nDate: " + val("resDate") +
      "\nTime: " + val("resTime") +
      "\nSpecial Request: " + (val("resRequest") || "N/A");

    var summaryTarget = document.getElementById("reservationSummaryText");
    if (summaryTarget) summaryTarget.textContent = summary;

    var modalElement = document.getElementById("reservationModal");
    if (modalElement && window.bootstrap) new bootstrap.Modal(modalElement).show();

    reservationForm.reset();
  });
}
// ===== END: Reservation Summary =====