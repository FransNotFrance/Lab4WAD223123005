const form = document.getElementById("registrationForm");
const feedback = document.getElementById("feedback");
const cardsContainer = document.getElementById("cardsContainer");
const summaryTableBody = document.querySelector("#summaryTable tbody");

// Validation function
function validateForm() {
  let valid = true;
  const fields = ["firstName", "lastName", "email", "programme", "year"];
  
  fields.forEach(id => {
    const input = document.getElementById(id);
    const error = input.nextElementSibling;
    if (!input.value.trim()) {
      error.textContent = `${id} is required`;
      valid = false;
    } else {
      error.textContent = "";
    }

    if (id === "email" && input.value) {
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!emailPattern.test(input.value)) {
        error.textContent = "Invalid email format";
        valid = false;
      }
    }
  });

  feedback.textContent = valid ? "" : "Please fix the errors above.";
  return valid;
}

// Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  // Collect form data
  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const email = document.getElementById("email").value;
  const programme = document.getElementById("programme").value;
  const year = document.getElementById("year").value;
  const interests = document.getElementById("interests").value;
  const photoUrl = document.getElementById("photoUrl").value || "https://via.placeholder.com/200";

  const fullName = `${firstName} ${lastName}`;

  // Create profile card
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${photoUrl}" alt="Profile photo of ${fullName}">
    <h3>${fullName}</h3>
    <p><strong>Programme:</strong> ${programme}</p>
    <p><strong>Year:</strong> ${year}</p>
    <p><strong>Interests:</strong> ${interests}</p>
    <button class="removeBtn">Remove</button>
  `;
  cardsContainer.appendChild(card);

  // Create summary table row
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${fullName}</td>
    <td>${programme}</td>
    <td>${year}</td>
    <td><button class="removeBtn">Remove</button></td>
  `;
  summaryTableBody.appendChild(row);

  // Remove functionality (both card & row)
  const removeProfile = () => {
    card.remove();
    row.remove();
  };

  card.querySelector(".removeBtn").addEventListener("click", removeProfile);
  row.querySelector(".removeBtn").addEventListener("click", removeProfile);

  // Reset form
  form.reset();
});
