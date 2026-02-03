
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
      "service_jgsq3bs",
      "template_usvyq8f",
      this
    ).then(
      function () {
        alert("Message sent successfully!");
      },
      function (error) {
        alert("Failed: " + error.text);
      }
    );

    form.reset();
  });

});