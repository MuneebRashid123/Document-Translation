
document.addEventListener("DOMContentLoaded", () => {
  const userLang = navigator.language || navigator.userLanguage;
  document.getElementById("user-lang").innerText = `🌍 Browser Language: ${userLang}`;

  fetch("https://ipapi.co/json/")
    .then(res => res.json())
    .then(data => {
      document.getElementById("user-location").innerText =
        `📍 Location: ${data.city}, ${data.country_name}`;
    })
    .catch(() => {
      document.getElementById("user-location").innerText = "📍 Location: Unknown";
    });
});


document.getElementById("uploadForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const fileInput = document.querySelector('input[name="document"]');
  const targetLang = document.getElementById("targetLang").value;

  if (fileInput.files.length === 0) {
    alert("Please select a file!");
    return;
  }

  const formData = new FormData();
  formData.append("document", fileInput.files[0]);
  formData.append("targetLang", targetLang);

  const statusDiv = document.getElementById("status");
  statusDiv.innerText = "⏳ Translating...";

  try {
    const res = await fetch("http://localhost:5000/translate", {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    if (data.success) {
      statusDiv.innerHTML = `
        ✅ Done! Detected Language: <b>${data.detectedLang}</b> 
        <br><a href="http://localhost:5000/download/${data.filename}" target="_blank">⬇ Download File</a>
      `;
    } else {
      statusDiv.innerText = "❌ " + data.message;
    }
  } catch (err) {
    console.error(err);
    statusDiv.innerText = "⚠️ Server error!";
  }
});
