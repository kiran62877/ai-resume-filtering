document.getElementById("uploadForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fileInput = document.getElementById("resume");
  const formData = new FormData();
  formData.append("resume", fileInput.files[0]);

  const res = await fetch("http://localhost:3000/upload", {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  document.getElementById("result").innerText = data.message;
});
