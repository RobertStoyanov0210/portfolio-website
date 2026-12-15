export function initCurrentYear() {
  const year = String(new Date().getFullYear());

  document.querySelectorAll('.current-year').forEach((element) => {
    element.textContent = year;
    element.setAttribute('datetime', year);
  });
}
