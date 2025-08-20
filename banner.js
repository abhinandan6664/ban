 (function () {
  if (document.getElementById("abhi-banner")) return; // prevent duplicates

  const banner = document.createElement("div");
  banner.id = "abhi-banner";
  banner.innerText = "@ABHINANDAN";

  // styles
  Object.assign(banner.style, {
    position: "fixed",
    top: "10px",
    left: "10px",
    zIndex: "99999",
    padding: "8px 14px",
    background: "linear-gradient(135deg, #03a9f4, #ff00ff)",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
    fontWeight: "bold",
    fontSize: "14px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(3,169,244,0.6), 0 0 20px rgba(255,0,255,0.4)",
    cursor: "default",
    userSelect: "none",
    animation: "abhiPulse 2s infinite"
  });

  // add keyframes with a style tag
  const style = document.createElement("style");
  style.textContent = `
    @keyframes abhiPulse {
      0% { box-shadow: 0 0 10px rgba(3,169,244,0.6), 0 0 20px rgba(255,0,255,0.4); }
      50% { box-shadow: 0 0 20px rgba(3,169,244,1), 0 0 40px rgba(255,0,255,0.7); }
      100% { box-shadow: 0 0 10px rgba(3,169,244,0.6), 0 0 20px rgba(255,0,255,0.4); }
    }
  `;
  document.head.appendChild(style);

  document.body.appendChild(banner);
})();

