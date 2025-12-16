document
  .getElementById("generateButton")
  .addEventListener("click", async () => {
    const response = await fetch("http://localhost:3000/api/randomStudent");
    const data = await response.json();
    document.getElementById("studentName").textContent = data.name;
  });
