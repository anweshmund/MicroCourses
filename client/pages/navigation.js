// Navigation helper functions for separate pages

// Global navigation functions
window.navigateToCourseDetail = function (courseId) {
  window.location.href = `course-detail.html?id=${courseId}`;
};

window.navigateToLearning = function (courseId, lessonId) {
  window.location.href = `learning.html?lesson=${courseId}-${lessonId}`;
};

window.navigateToCourses = function () {
  window.location.href = "courses.html";
};

window.navigateToProgress = function () {
  window.location.href = "progress.html";
};

window.navigateToCreator = function () {
  window.location.href = "creator.html";
};

window.navigateToAdmin = function () {
  window.location.href = "admin.html";
};

window.navigateToHome = function () {
  window.location.href = "../index.html";
};

// Back navigation
window.goBack = function () {
  window.history.back();
};

// Modal functions
window.openModal = function (modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
};

window.closeModal = function (modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
};

// Success modal
window.showSuccessModal = function (title, message) {
  const modal = document.getElementById("successModal");
  const titleElement = document.getElementById("success-title");
  const messageElement = document.getElementById("success-message");

  if (titleElement) titleElement.textContent = title;
  if (messageElement) messageElement.textContent = message;

  openModal("successModal");

  setTimeout(() => {
    closeModal("successModal");
  }, 3000);
};
