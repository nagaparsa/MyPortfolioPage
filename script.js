// Naga R Parsa — Portfolio Interactions

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Drawer
  const menuBtn = document.getElementById("menuBtn");
  const drawer = document.getElementById("navDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");

  function openDrawer() {
    drawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (menuBtn && drawer && drawerBackdrop && drawerClose) {
    menuBtn.addEventListener("click", openDrawer);
    drawerClose.addEventListener("click", closeDrawer);
    drawerBackdrop.addEventListener("click", closeDrawer);
    drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeDrawer));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  // Toast Notification
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  // Experience Expand / Collapse
  const toggleTimelineBtn = document.getElementById("toggleTimelineBtn");
  const timelineExtra = document.getElementById("timelineExtra");

  if (toggleTimelineBtn && timelineExtra) {
    toggleTimelineBtn.addEventListener("click", () => {
      const expanded = timelineExtra.classList.toggle("is-expanded");
      toggleTimelineBtn.setAttribute("aria-expanded", String(expanded));
      toggleTimelineBtn.textContent = expanded
        ? "Show fewer roles"
        : "Show 4 earlier roles (1997–2008)";
    });
  }

  // Skill Group Filtering
  const filterBtns = document.querySelectorAll("[data-skill-filter]");
  const skillGroups = document.querySelectorAll(".skill-group");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-skill-filter");
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      skillGroups.forEach((group) => {
        const match = filter === "all" || group.getAttribute("data-group") === filter;
        group.hidden = !match;
      });
    });
  });

  // Compose Email Form
  const connectForm = document.getElementById("connectForm");
  const topicInput = document.getElementById("connectTopic");

  if (connectForm && topicInput) {
    connectForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const topic = topicInput.value.trim();
      const subject = topic
        ? `Inquiry: ${topic}`
        : "Connecting from your portfolio";
      window.location.href = `mailto:nparsa@gmail.com?subject=${encodeURIComponent(subject)}`;
      showToast("Opening email client");
      topicInput.value = "";
    });
  }

  // Copy Email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("nparsa@gmail.com");
        showToast("Copied nparsa@gmail.com");
      } catch {
        showToast("nparsa@gmail.com");
      }
    });
  }
});
