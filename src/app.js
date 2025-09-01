import gsap from "gsap";
import { tabStore } from "./modules/store";

(() => {
  // theme control
  document.documentElement.classList.toggle(
    "dark",
    localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches),
  );

  const themeSwitch = document.querySelector(".themeSwitch");
  themeSwitch.addEventListener("change", () => {
    if (themeSwitch.checked) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  });

  // menu control
  const menuButton = document.querySelector("#menuButton");
  const menuSwitch = document.querySelector(".drawer-toggle");
  let drawerOpened = false;
  menuButton.addEventListener("click", () => {
    menuSwitch.checked = !menuSwitch.checked;
    drawerOpened = !drawerOpened;
    if (drawerOpened) {
      menuButton.classList.add("open");
    } else {
      menuButton.classList.remove("open");
    }
  });

  // page control
  function showTab(tabId, skipAnimation = false) {
    const nextPage = document.getElementById(tabId);
    nextPage.style.display = "block";
    nextPage.classList.add("active");

    updateActiveTabButton(tabId);

    if (skipAnimation) {
      nextPage.style.opacity = 1;
      nextPage.style.transform = "translateX(0)";
    } else {
      gsap.fromTo(
        nextPage,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.3 },
      );
    }

    tabStore.getState().setTab(tabId);
  }

  function initTabs() {
    const initialTab = tabStore.getState().currentTab;
    showTab(initialTab, true);
  }

  function updateActiveTabButton(activeTabId) {
    document.querySelectorAll(".app-footer button").forEach((btn) => {
      if (btn.dataset.tab === activeTabId) {
        btn.classList.add("current");
      } else {
        btn.classList.remove("current");
      }
    });
  }

  document.querySelectorAll(".app-footer button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextTabId = btn.dataset.tab;
      const store = tabStore.getState();
      const currentTabId = store.currentTab;

      if (currentTabId === nextTabId) return;

      const currentPage = document.getElementById(currentTabId);
      const nextPage = document.getElementById(nextTabId);

      gsap.to(currentPage, {
        opacity: 0,
        x: -20,
        duration: 0.3,
        onComplete: () => {
          currentPage.classList.remove("active");
          currentPage.style.display = "none";
          showTab(nextTabId);
        },
      });
    });
  });

  window.addEventListener("DOMContentLoaded", initTabs);
})();
