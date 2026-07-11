//  Age Calculator
document.getElementById("ageBtn").addEventListener("click", function() {
  // Create DOB using new Date()
  let dob = new Date("2002-07-10"); // 10 July 2002

  // Get current year
  let currentYear = new Date().getFullYear();

  // Get birth year
  let birthYear = dob.getFullYear();

  // Calculate age
  let age = currentYear - birthYear;

  // Print result
  document.getElementById("ageOutput").textContent = "Employee Age: " + age + " Years";
}); 