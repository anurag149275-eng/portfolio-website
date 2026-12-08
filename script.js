function showMessage(){
    alert("Welcome to my Portfolio Website!");
}
window.onscroll = function() {
    let btn = document.getElementById("topBtn");
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
const text = "BCA Graduate | Aspiring Software Developer";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 80);
    }
}

window.onload = typeWriter;
emailjs.init("sRDj8xtc9NVhWAs5F");

const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    emailjs.send("service_363xqx7", "template_xk1uac8", {
      from_name: document.getElementById("name").value,
      from_email: document.getElementById("email").value,
      message: document.getElementById("message").value,
      to_name: "Anurag"
    }).then(function() {
      alert("Message sent successfully!");
      form.reset();
    }, function() {
      alert("Failed to send. Please try again.");
    });
  });
}