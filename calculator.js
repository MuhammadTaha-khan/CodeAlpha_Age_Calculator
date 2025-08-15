// script.js
document.getElementById('ageForm').addEventListener('submit', function(e) {
  e.preventDefault();

  let day = parseInt(document.getElementById('day').value);
  let month = parseInt(document.getElementById('month').value);
  let year = parseInt(document.getElementById('year').value);

  // Validate the date
  let birthDate = new Date(year, month - 1, day);
  if (
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    document.getElementById('result').innerHTML = "❌ Invalid date! Please enter a valid DOB.";
    return;
  }

  let today = new Date();
  if (birthDate > today) {
    document.getElementById('result').innerHTML = "❌ Date of birth cannot be in the future.";
    return;
  }

  // Calculate age
  let years = today.getFullYear() - year;
  let months = today.getMonth() - (month - 1);
  let days = today.getDate() - day;

  // Adjust if negative days/months
  if (days < 0) {
    months--;
    let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += prevMonth;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById('result').innerHTML =
    `🎉 You are <strong>${years}</strong> years, <strong>${months}</strong> months, and <strong>${days}</strong> days old.`;
});
