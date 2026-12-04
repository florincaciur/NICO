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
  const preferred = new URLSearchParams(location.search).get("format");
  if (!mode.value && (preferred === "online" || preferred === "cabinet")) {
    mode.value = preferred === "online" ? "online" : "la cabinet în Suceava";
  }

  function clearDraft() {
    next.hidden = true;
    draft.textContent = "";
    status.textContent = "";
  }

  function clearErrors() {
    for (const field of [date, hour]) {
      field.removeAttribute("aria-invalid");
      document.getElementById(field.id + "-error").textContent = "";
    }
  }

  function showError(field, message) {
    clearDraft();
    field.setAttribute("aria-invalid", "true");
    document.getElementById(field.id + "-error").textContent = message;
    field.focus();
  }

  function prepare() {
    const current = now();
    date.min = current.slice(0, 10);
    clearErrors();
    if (date.value && date.value < date.min) {
      showError(date, "Data a trecut. Alege o zi viitoare, după ora României.");
      return;
    }
    if (!form.reportValidity()) {
      clearDraft();
      return;
    }
    if ([0, 6].includes(date.valueAsDate.getUTCDay())) {
      showError(date, "Alege o zi de luni până vineri.");
      return;
    }
    if (date.value + "T" + hour.value <= current) {
      showError(hour, "Ora a trecut. Alege o oră viitoare, după ora României.");
      return;
    }
    const day = date.value.split("-").reverse().join(".");
    return "Bună ziua, aș dori o ședință individuală " + mode.value +
      " pe " + day + ", la " + hour.value + " (ora României). Este posibil? Dacă nu, ce altă oră îmi propuneți?";
  }

  function validateDraft() {
    if (next.hidden) return;
    const message = prepare();
    if (!message) return;
    if (message !== draft.textContent) {
      clearDraft();
      status.textContent = "Preferințele s-au schimbat. Verifică din nou mesajul.";
      return;
    }
    return message;
  }

  function onEdit() {
    clearErrors();
    clearDraft();
    date.min = now().slice(0, 10);
  }
  form.addEventListener("input", onEdit);
  form.addEventListener("change", onEdit);
  window.addEventListener("pageshow", () => {
    date.min = now().slice(0, 10);
    if (!next.hidden) validateDraft();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = prepare();
    if (!message) return;
    status.textContent = "";
    next.hidden = false;
    draft.textContent = message;
    draft.focus();
  });

  next.querySelector('[value="copy"]').addEventListener("click", async () => {
    const message = validateDraft();
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      if (draft.textContent === message) status.textContent = "Mesaj copiat.";
    } catch {
      if (draft.textContent !== message) return;
      draft.focus();
      window.getSelection().selectAllChildren(draft);
      status.textContent = "Copiază textul selectat cu Ctrl+C, ⌘C sau opțiunea Copiază a dispozitivului.";
    }
  });

  next.addEventListener("click", event => {
    const channel = event.target.closest("button")?.value;
    if (channel !== "wa" && channel !== "email") return;
    const message = validateDraft();
    if (!message) return;
    status.textContent = "Trimite mesajul din aplicația aleasă și așteaptă confirmarea. Dacă aplicația nu se deschide, poți copia mesajul sau suna la 0726 297 306.";
    const destination = channel === "wa" ? "https://wa.me/40726297306?text=" :
      "mailto:nicoletaamihaesi@yahoo.com?subject=Programare&body=";
    window.location.assign(destination + encodeURIComponent(message));
  });
  date.min = now().slice(0, 10);
  form.hidden = false;
})();
