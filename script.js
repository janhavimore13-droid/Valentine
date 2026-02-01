function handleClick() {
    const btn = document.getElementById("myButton");
  
    btn.textContent = "YAYYY 💖";
  
    confetti({
      particleCount: 200,
      spread: 80,
      origin: { y: 0.6 }
    });
  
    setTimeout(() => {
      btn.textContent = "Best decision ever 😌";
    }, 1500);
  }
  
  const noBtn = document.getElementById("noButton");
  
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);
  
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  });
  