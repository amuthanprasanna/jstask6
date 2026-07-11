// Multi-Country Meeting Time
document.getElementById("meetingBtn").addEventListener("click", function() {
  let now = new Date();

  // India
  let india = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });

  // USA (New York)
  let usa = now.toLocaleString("en-US", { timeZone: "America/New_York" });

  // Japan (Tokyo)
  let japan = now.toLocaleString("en-US", { timeZone: "Asia/Tokyo" });

  // Print results
  document.getElementById("indiaTime").textContent = "India Time: " + india;
  document.getElementById("usaTime").textContent = "New York Time: " + usa;
  document.getElementById("japanTime").textContent = "Tokyo Time: " + japan;
});