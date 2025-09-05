// Function to ask backend for alt text
async function suggestAlt(img) {
  try {
    const response = await fetch("/api/alt", {
      method: "POST",
      body: JSON.stringify({ imageUrl: img.src }),
    });

    const data = await response.json();

    if (data.alt) {
      img.alt = data.alt; // Apply AI alt text to image
      console.log(`AI Suggested alt: ${data.alt}`);
      alert(`Suggested alt for image: ${data.alt}`);
    } else {
      alert("❌ Could not generate alt text.");
    }
  } catch (err) {
    console.error(err);
    alert("⚠ Error generating alt text.");
  }
}
