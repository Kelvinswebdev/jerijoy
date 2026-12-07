
const purposeElements = document.querySelectorAll(
  ".purpose-image, .purpose-content"
);

const purposeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      purposeObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

purposeElements.forEach((element) => {
  purposeObserver.observe(element);
});



// ########################################################

