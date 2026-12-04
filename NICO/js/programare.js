(() => {
  const form = document.querySelector("#cerere");
  const date = form.querySelector("#zi");
  const hour = form.querySelector("#ora");
  const mode = form.querySelector("#format");
  const status = form.querySelector("[role=status]");
  const draft = form.querySelector("#preview");
  const next = form.querySelector("#continua");
  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Bucharest", year: "numeric", month: "2-digit",
    day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  });
  function now() {
    const t = Object.fromEntries(clock.formatToParts().map(p => [p.type, p.value]));
    return t.year + "-" + t.month + "-" + t.day + "T" + t.hour + ":" + t.minute;
  }
  for (let i = 8; i <= 19; ++i) {
    hour.add(new Option(String(i).padStart(2, "0") + ":00"));
  }
  function reset() {
    date.min = now().slice(0, 10);
    status.textContent = "";
    next.hidden = true;
    draft.textContent = "";
  }
  function prepare() {
    reset();
    if (!form.reportValidity()) return;
    if ([0, 6].includes(date.valueAsDate.getUTCDay())) {
      status.textContent = "Alege o zi de luni până vineri.";
      date.focus();
      return;
    }
    if (date.value + "T" + hour.value <= now()) {
      status.textContent = "Ora a trecut. Alege o oră viitoare, după ora României.";
      hour.focus();
      return;
    }
    const day = date.value.split("-").reverse().join(".");
    return "Bună ziua, aș dori o ședință individuală " + mode.value +
      " pe " + day + ", la " + hour.value + " (ora României). Este posibil? Dacă nu, ce altă oră îmi propuneți?";
  }
  form.addEventListener("input", reset);
  form.addEventListener("change", reset);
  window.addEventListener("pageshow", reset);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = prepare();
    if (!message) return;
    next.hidden = false;
    draft.textContent = message;
    draft.focus();
  });
  next.addEventListener("click", event => {
    const channel = event.target.closest("button")?.value;
    if (!channel) return;
    const shown = draft.textContent;
    const message = prepare();
    if (!message || message !== shown) return;
    next.hidden = false;
    draft.textContent = message;
    status.textContent = "Trimite mesajul din aplicația aleasă și așteaptă confirmarea. Dacă aplicația nu se deschide, poți copia mesajul sau suna la 0726 297 306.";
    const destination = channel === "wa" ? "https://wa.me/40726297306?text=" :
      "mailto:nicoletaamihaesi@yahoo.com?subject=Programare&body=";
    window.location.assign(destination + encodeURIComponent(message));
  });
  reset();
  form.hidden = false;
})();
