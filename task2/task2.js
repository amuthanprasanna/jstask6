// Online Appointment Scheduler

document.getElementById("apptBtn").addEventListener("click", function() {
  // Create today's date
  let appointment = new Date();

  // Change appointment details
  appointment.setFullYear(2026);       // Year → 2026
  appointment.setMonth(6);             // Month → July
  appointment.setDate(15);             // Date → 15
  appointment.setHours(10);            // Hours → 10 (24-hour format)
  appointment.setMinutes(30);          // Minutes → 30

  // Print updated appointment
  document.getElementById("apptOutput").textContent =
    "Updated Appointment: " + appointment.toString();
});