
const photo = document.getElementById("photo");
const preview = document.getElementById("preview");
const promptBox = document.getElementById("prompt");
const status = document.getElementById("status");

photo.addEventListener("change", () => {
  const file = photo.files[0];
  if (!file) return;

  preview.src = URL.createObjectURL(file);
  preview.classList.remove("hidden");
  status.textContent = "ছবি আপলোড হয়েছে!";
});

document.getElementById("makePrompt").addEventListener("click", () => {
  if (!photo.files.length) {
    status.textContent = "আগে ছবি নির্বাচন করুন।";
    return;
  }

  const style = document.getElementById("style").value;
  const duration = document.getElementById("duration").value;
  const ratio = document.getElementById("ratio").value;

  promptBox.value = `
Create an ultra-realistic cinematic family video.

VIDEO STYLE: ${style}
DURATION: ${duration}
ASPECT RATIO: ${ratio}

STRICT IDENTITY PRESERVATION:
Preserve the exact recognizable faces of the father,
mother and son from the uploaded reference image.

Do not change facial features, eyes, nose, lips,
skin tone, hairstyle, hijab or clothing.

ACTION:
The father gently places his hand on his son's shoulder.
The mother smiles warmly.
The son smiles naturally.

CAMERA:
Slow cinematic camera push-in.
Keep all three faces sharp and stable.

VISUAL STYLE:
Bright natural daylight.
Vibrant orange gradient sky.
Rich natural green trees and grass.
Strong background blur.
Natural skin tones.
Professional DSLR cinematic look.

NEGATIVE:
No face swap, no face morphing, no identity drift,
no extra people, no distorted hands, no clothing changes.

Use the uploaded image as the reference image.
`;

  status.textContent = "ভিডিও Prompt তৈরি হয়েছে!";
});

document.getElementById("copy").addEventListener("click", async () => {
  await navigator.clipboard.writeText(promptBox.value);
  status.textContent = "Prompt কপি হয়েছে!";
});

document.getElementById("render").addEventListener("click", () => {
  status.textContent =
    "Prompt কপি করে Cloud Render-এর Image to Video অপশনে ব্যবহার করুন।";
});
