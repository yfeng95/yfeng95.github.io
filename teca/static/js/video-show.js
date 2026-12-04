const videoContainer = document.getElementById("video-container");
const video1 = document.getElementById("video1");
const video2 = document.getElementById("video2");

videoContainer.addEventListener("mousemove", (event) => {
  const containerWidth = videoContainer.offsetWidth;
  const mouseX = event.pageX - videoContainer.offsetLeft;
  const ratio = mouseX / containerWidth;

  video1.style.width = `${ratio * 100}%`;
  video2.style.width = `${(1 - ratio) * 100}%`;
});
