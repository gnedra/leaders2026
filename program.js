const dayLinks = document.querySelector(".day-links");
const tabs = Array.from(dayLinks.querySelectorAll("a"));
const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));
const defaultIndex = tabs.findIndex((tab) => tab.hash === "#ceremony");

function selectDay(index, updateAddress = false) {
  tabs.forEach((tab, position) => {
    const isSelected = position === index;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    panels[position].hidden = !isSelected;
  });
  if (updateAddress) history.replaceState(null, "", tabs[index].hash);
}

function showDayFromAddress() {
  const match = tabs.findIndex((tab) => tab.hash === window.location.hash);
  if (match >= 0) selectDay(match);
}

dayLinks.setAttribute("role", "tablist");
tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;

  tab.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectDay(index, true);
  });
  tab.addEventListener("keydown", (event) => {
    const target = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];

    if (target === undefined) return;
    event.preventDefault();
    selectDay(target, true);
    tabs[target].focus();
  });
});

selectDay(defaultIndex);
showDayFromAddress();
window.addEventListener("hashchange", showDayFromAddress);
