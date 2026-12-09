"use strict";

const steps = [
  {
    title: "Find the destination",
    description: "DNS translates a website's hostname into an IP address that the client can use."
  },
  {
    title: "Establish a connection",
    description: "For this TCP-based example, the client and server establish an ordered byte stream before exchanging application data."
  },
  {
    title: "Secure the conversation",
    description: "TLS authenticates the server and negotiates encryption, protecting the following HTTP exchange."
  },
  {
    title: "Request and receive the page",
    description: "The browser sends an HTTP request through the secure connection. The server responds with the page and its resources."
  }
];

let currentStep = 0;
const nextButton = document.querySelector("#next-step");
const markers = [...document.querySelectorAll(".request-steps li")];
const title = document.querySelector("#step-title");
const description = document.querySelector("#step-description");

nextButton.addEventListener("click", () => {
  currentStep = (currentStep + 1) % steps.length;
  markers.forEach((marker, index) => {
    marker.classList.toggle("current", index === currentStep);
    if (index === currentStep) marker.setAttribute("aria-current", "step");
    else marker.removeAttribute("aria-current");
  });
  title.textContent = steps[currentStep].title;
  description.textContent = steps[currentStep].description;
  nextButton.innerHTML = currentStep === steps.length - 1
    ? 'Start again <span aria-hidden="true">↻</span>'
    : 'Next step <span aria-hidden="true">→</span>';
});
