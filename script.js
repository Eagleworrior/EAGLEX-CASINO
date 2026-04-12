document.addEventListener("DOMContentLoaded", () => {
  // Example: attach to a deposit button
  const depositBtn = document.getElementById("depositBtn");

  if (depositBtn) {
    depositBtn.addEventListener("click", () => {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;

          // Send location to backend for validation
          const res = await fetch("/check-location", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ latitude, longitude })
          });

          const data = await res.json();
          if (!data.allowed) {
            alert("Transactions are not permitted in your region.");
            return;
          }

          // Continue with deposit logic here...
          alert("Deposit allowed. Proceeding...");
        },
        (err) => {
          alert("Location access required to continue.");
        }
      );
    });
  }
});

