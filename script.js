const projectCards = document.querySelectorAll(".project-card");
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const closeBtn = document.querySelector(".close-btn");
const carouselTrack = document.querySelector(".carousel-track");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const robotArm = document.getElementById("robot-arm");

// Project data
const projects = {
  1: {
    title: "AI Robot Assistant",
    summary: "An AI-powered robot arm that interacts with humans and performs tasks autonomously.",
    media: [
      "images/img1.jpg",
      "assets/images/robot-arm-demo.gif",
      "videos/track.mp4"
    ]
  },
  2: {
    title: "Autonomous Drone",
    summary: "A self-flying drone with object detection and real-time video processing.",
    media: [
      "assets/images/drone.jpg",
      "assets/images/drone-flight.jpg",
      "assets/videos/drone-demo.mp4"
    ]
  }
};

// Carousel index
let currentSlide = 0;

projectCards.forEach(card => {
  card.addEventListener("click", () => {
    const projectId = card.dataset.project;
    const project = projects[projectId];

    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    // Reset carousel
    carouselTrack.innerHTML = "";
    currentSlide = 0;
    project.media.forEach(src => {
      let element;
      if (src.endsWith(".mp4")) {
        element = document.createElement("video");
        element.src = src;
        element.controls = true;
      } else {
        element = document.createElement("img");
        element.src = src;
      }
      carouselTrack.appendChild(element);
    });

    modal.classList.remove("hidden");

    // Animate robot arm bringing modal
    gsap.fromTo(robotArm, 
      {x: 400}, 
      {x: -100, duration: 1.2, ease: "power3.out"}
    );
    gsap.from(".modal-content", {scale: 0.5, opacity: 0, duration: 0.8, delay: 0.5});
  });
});

closeBtn.addEventListener("click", () => {
  gsap.to(robotArm, {x: 400, duration: 1.2, ease: "power3.in"});
  gsap.to(".modal-content", {scale: 0.5, opacity: 0, duration: 0.5, onComplete: () => {
    modal.classList.add("hidden");
  }});
});

// Carousel controls
nextBtn.addEventListener("click", () => {
  if (currentSlide < carouselTrack.children.length - 1) {
    currentSlide++;
    carouselTrack.style.transform = `translateX(-${400 * currentSlide}px)`;
  }
});

prevBtn.addEventListener("click", () => {
  if (currentSlide > 0) {
    currentSlide--;
    carouselTrack.style.transform = `translateX(-${400 * currentSlide}px)`;
  }
});


gsap.registerPlugin(ScrollTrigger);

// Robot arm scroll animations
function animateSection(sectionId, xOffset, yOffset) {
  gsap.fromTo("#robot-arm",
    {x: 400, y: 0}, // start off-screen
    {
      x: xOffset,
      y: yOffset,
      scrollTrigger: {
        trigger: sectionId,
        start: "top center",
        end: "bottom center",
        scrub: true
      }
    }
  );
}

// Projects: robot arm hovers at top
animateSection("#projects", -100, 0);

// Education: robot arm moves down
animateSection("#education", -150, 200);

// Professional: robot arm moves further down
animateSection("#professional", -200, 400);

