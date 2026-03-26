let count = 0;
const btn = document.getElementById("clickBtn");
const counter = document.getElementById("counter");
const message = document.getElementById("message");

btn.addEventListener("click", () => {
  count++;
  counter.textContent = "Clicks: " + count;

  // Rang o'zgaradi
  document.body.style.background = `hsl(${count * 10}, 70%, 20%)`;

  // Har 10 klikda yangi message
  if (count % 10 === 0) {
    message.textContent = getMessage(count);
    btn.classList.toggle("glow");
  }

  // Button qochadi (fun effect)
  if (count > 20) {
    btn.style.position = "absolute";
    btn.style.top = Math.random() * 80 + "%";
    btn.style.left = Math.random() * 80 + "%";
  }

  // Crazy mode
  if (count > 50) {
    document.body.style.transform = `rotate(${count}deg)`;
  }
});

function getMessage(c) {
  const messages = [
    " You can't stop now...",
    " Just one more click...",
    " You're addicted!",
    " There is no escape",
    " I see you clicking...",
    " Keep going..."
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}