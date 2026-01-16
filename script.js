const analyzeBtn = document.getElementById("analyze");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");

// 🔴 REPLACE with your ngrok URL
const BACKEND_URL = "https://alex-apostolic-charita.ngrok-free.dev";

analyzeBtn.onclick = async () => {
  try {
    statusEl.innerText = "Reading document…";
    resultEl.innerText = "";

    // 1. Get current document from Adobe Express
    const doc = await window.CCEverywhere.getDocument();

    statusEl.innerText = "Extracting intent…";

    // 2. Call your FastAPI backend
    const response = await fetch(`${BACKEND_URL}/extract-intent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        docId: doc.id,
        title: doc.title || "Untitled Document",
        pdfBase64: doc.pdfBase64
      })
    });

    const data = await response.json();

    statusEl.innerText = "Done";
    resultEl.innerText = data.abstract;

  } catch (err) {
    console.error(err);
    statusEl.innerText = "Error";
    resultEl.innerText = "Failed to analyze document.";
  }
};
