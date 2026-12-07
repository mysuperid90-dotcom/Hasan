
const photo = document.getElementById("photo");
const preview = document.getElementById("preview");
const promptBox = document.getElementById("prompt");
const status = document.getElementById("status");

photo.addEventListener("change", () => {
  const file = photo.files[0];
  if (!file) return;
  preview.src = URL.createObjectURL(file);
  preview.classList.remove("hidden");
  status.textContent = "ছবি নির্বাচন সম্পন্ন!";
});

document.getElementById("makePrompt").addEventListener("click", () => {
  if (!photo.files.length) {
    status.textContent = "আগে ছবি নির্বাচন করুন।";
    return;
  }

  const category = document.getElementById("style").value;
  const duration = document.getElementById("duration").value;
  const ratio = document.getElementById("ratio").value;

  const prompt = `
Create an ultra-realistic cinematic video.

CATEGORY: ${category}
DURATION: ${duration}
ASPECT RATIO: ${ratio}

REFERENCE IMAGE:
Use the uploaded image as the main visual reference.

IDENTITY PRESERVATION:
If the image contains people, preserve their
original facial identity, facial features,
skin tone, hairstyle and clothing.
Do not replace or alter their faces.

If the image contains products, nature or objects,
preserve their original appearance and details.

CINEMATIC CAMERA:
Professional DSLR quality.
Smooth camera movement.
Natural realistic motion.
Beautiful depth of field.
Sharp main subject.
Soft background blur.

COLOR GRADING:
Bright cinematic outdoor color grading.
Vibrant natural colors.
Rich fresh green vegetation.
Smooth solid vibrant orange sky gradient
when the sky is visible.
Natural daylight.
Balanced exposure.
Natural skin tones.

QUALITY:
Ultra realistic.
High detail.
Professional cinematic production.

NEGATIVE PROMPT:
No face distortion.
No identity change.
No extra fingers.
No deformed objects.
No flickering.
No unnatural movement.
No unwanted people.

Create a beautiful cinematic video
based on the selected category.
`;

  promptBox.value = prompt;
  status.textContent = "আপনার Cinematic Prompt তৈরি হয়েছে!";
});

document.getElementById("copy").addEventListener("click", async () => {
  if (!promptBox.value) return;
  await navigator.clipboard.writeText(promptBox.value);
  status.textContent = "Prompt কপি হয়েছে!";
});

document.getElementById("render").addEventListener("click", () => {
  status.textContent =
    "Prompt তৈরি হয়েছে। এটি AI Video Generator-এ ব্যবহার করুন।";
});
