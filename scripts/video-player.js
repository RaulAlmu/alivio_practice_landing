export function launchVideo() {
  const wrapper = document.querySelector(".success__video-wrapper");
  if (!wrapper) return;

  const video = wrapper.querySelector(".success__video");
  const icon = wrapper.querySelector(".success__icon");

  if (!video || !icon) return;

  icon.addEventListener("click", () => {
    video.play();
    icon.style.opacity = "0";
    icon.style.pointerEvents = "none";
  });

  video.addEventListener("pause", () => {
    icon.style.opacity = "1";
    icon.style.pointerEvents = "auto";
  });

  video.addEventListener("ended", () => {
    video.currentTime = 0;
    video.pause();
    video.load();
    icon.style.opacity = "1";
    icon.style.pointerEvents = "auto";
  });
}
