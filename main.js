// Simple interaction placeholder
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".primary-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      alert("Thank you for your interest in MechDesign AI!");
    });
  });
});
