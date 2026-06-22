document.addEventListener("DOMContentLoaded", () => {
  initThemeToggleEngine();
  initLiveChatEngine();
  initTopicPillsEngine();
});

// Sync Theme Status Parameters with Dynamic Subtext Labels
function initThemeToggleEngine() {
  const themeTogglers = document.querySelectorAll(".globalThemeToggler");
  if (themeTogglers.length === 0) return;

  const activeTheme = localStorage.getItem("tutor-theme") || "dark";
  document.documentElement.setAttribute("data-theme", activeTheme);

  themeTogglers.forEach((toggler) => {
    updateToggleIconAndText(toggler, activeTheme);

    toggler.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";

      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem("tutor-theme", nextTheme);

      document.querySelectorAll(".globalThemeToggler").forEach((t) => {
        updateToggleIconAndText(t, nextTheme);
      });
    });
  });
}

function updateToggleIconAndText(toggler, theme) {
  const icon =
    toggler.querySelector(".theme-icon-indicator") ||
    toggler.querySelector("i");
  const labelText = toggler.querySelector(".theme-text-lbl");

  if (!icon) return;

  if (theme === "light") {
    icon.className = "fas fa-moon theme-icon-indicator";
    if (labelText) labelText.textContent = "Theme: Light";
  } else {
    icon.className = "fas fa-sun theme-icon-indicator";
    if (labelText) labelText.textContent = "Theme: Dark";
  }
}

// Real-time Chat Communications Controller Component
function initLiveChatEngine() {
  const chatForm = document.getElementById("chatInputFormPipeline");
  const chatInput = document.getElementById("userPromptInputField");
  const scrollerContainer = document.getElementById("chatScrollerViewAnchor");

  if (!chatForm || !chatInput || !scrollerContainer) return;

  // Check URL parameters for Quick Topic triggers redirected from Dashboard
  const urlParams = new URLSearchParams(window.location.search);
  const contextTopic = urlParams.get("topic");
  if (contextTopic) {
    chatInput.value = `Can you explain ${contextTopic} in simple terms with an example?`;
    chatInput.focus();
    window.history.replaceState(null, "", "/tutor");
  }

  scrollerContainer.scrollTop = scrollerContainer.scrollHeight;

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const messageText = chatInput.value.trim();
    if (!messageText) return;

    let chatId =
      new URLSearchParams(window.location.search).get("chatId") || null;

    appendMessageBubble("user", messageText);
    chatInput.value = "";
    scrollerContainer.scrollTop = scrollerContainer.scrollHeight;

    const fallbackLoadingId = appendMessageBubble(
      "ai",
      "Thinking parsing context...",
    );
    scrollerContainer.scrollTop = scrollerContainer.scrollHeight;

    try {
      const response = await fetch("/tutor/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageText, chatId: chatId }),
      });

      const data = await response.json();
      document.getElementById(fallbackLoadingId).remove();

      if (data.error) {
        appendMessageBubble("ai", `System Warning: ${data.error}`);
      } else {
        appendMessageBubble("ai", data.response);
        if (!chatId && data.chatId) {
          window.history.replaceState(null, "", `/tutor?chatId=${data.chatId}`);
        }
      }
    } catch (error) {
      document.getElementById(fallbackLoadingId).remove();
      appendMessageBubble("ai", "Critical pipeline transmission block.");
    }

    scrollerContainer.scrollTop = scrollerContainer.scrollHeight;
  });
}

function appendMessageBubble(sender, text) {
  const scrollerContainer = document.getElementById("chatScrollerViewAnchor");
  const rowDiv = document.createElement("div");
  const bubbleId =
    "bubble_" + Date.now() + Math.random().toString(36).substr(2, 5);

  rowDiv.className = `chat-bubble-row ${sender}-type`;
  rowDiv.id = bubbleId;

  const formattedText = text.replace(/\n/g, "<br>");

  rowDiv.innerHTML = `
        <div class="chat-message-bubble">
            <p>${formattedText}</p>
        </div>
    `;

  scrollerContainer.appendChild(rowDiv);
  return bubbleId;
}

// Maps dashboard quick action topic clicks to tutor routing context injection
function initTopicPillsEngine() {
  const pills = document.querySelectorAll(".topic-pill");
  if (pills.length === 0) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const selectedTopic = pill.getAttribute("data-topic");
      if (selectedTopic) {
        window.location.href = `/tutor?topic=${encodeURIComponent(selectedTopic)}`;
      }
    });
  });
}

function togglePasswordVisibility(fieldId) {
  const passwordField = document.getElementById(fieldId);
  const toggleButtonIcon = passwordField.nextElementSibling.querySelector("i");

  if (passwordField.type === "password") {
    passwordField.type = "text";
    toggleButtonIcon.className = "far fa-eye-slash";
  } else {
    passwordField.type = "password";
    toggleButtonIcon.className = "far fa-eye";
  }
}
