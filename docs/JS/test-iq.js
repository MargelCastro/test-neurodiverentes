(() => {
  "use strict";

  const config = window.IQ_TEST_CONFIG;
  if (!config) return;
  const $ = (id) => document.getElementById(id);
  const storageKey = `tests-neurodivergentes:iq:${config.audience}`;
  let current = 0;
  let answers = Array(config.questions.length).fill(null);

  const escapeHtml = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  const save = () => localStorage.setItem(storageKey, JSON.stringify({ current, answers, name: $("participantName").value, age: $("participantAge").value }));
  const domainName = (key) => config.domains[key];

  function renderQuestion() {
    const item = config.questions[current];
    $("questionCount").textContent = `Ejercicio ${current + 1} de ${config.questions.length}`;
    $("domainName").textContent = domainName(item.d);
    $("progressValue").style.width = `${((current + 1) / config.questions.length) * 100}%`;
    $("previousBtn").disabled = current === 0;
    $("nextBtn").disabled = answers[current] === null;
    $("nextBtn").textContent = current === config.questions.length - 1 ? "Ver resultado" : "Siguiente";
    $("question").textContent = item.q;
    $("visual").textContent = item.v || "";
    $("visual").classList.toggle("iq-hidden", !item.v);
    $("options").innerHTML = item.o.map((option, index) => `<button class="iq-option" type="button" role="radio" aria-checked="${answers[current] === index}" data-option="${index}"><b>${String.fromCharCode(65 + index)}.</b><span>${escapeHtml(option)}</span></button>`).join("");
    $("options").querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
      answers[current] = Number(button.dataset.option);
      save();
      renderQuestion();
    }));
  }

  function reportHtml(result) {
    const domains = Object.entries(result.byDomain).map(([key, value]) => `<tr><th>${escapeHtml(domainName(key))}</th><td>${value}/100</td></tr>`).join("");
    return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${escapeHtml(config.reportTitle)}</title><style>body{font-family:Arial,sans-serif;color:#172033;line-height:1.55;margin:0;padding:2rem;background:#f5f7fb}main{max-width:780px;margin:auto;background:#fff;padding:2rem;border:1px solid #dce2f0}h1{color:#3730a3}.notice{padding:1rem;background:#fff7ed;border-left:4px solid #f59e0b}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:.7rem;border-bottom:1px solid #dce2f0}@media print{body{padding:0;background:white}main{border:0}}</style></head><body><main><p>Tests Neurodivergentes Online · ${escapeHtml(new Date().toLocaleDateString("es"))}</p><h1>${escapeHtml(config.reportTitle)}</h1><p><strong>Participante:</strong> ${escapeHtml(result.name)} · <strong>Edad:</strong> ${escapeHtml(result.age)} años</p><div class="notice"><strong>Resultado educativo y orientativo.</strong> Este documento registra el desempeño en ejercicios propios de esta web. No mide un coeficiente intelectual clínico, no emplea baremos normativos y no permite diagnosticar altas capacidades, discapacidad intelectual ni ninguna condición.</div><h2>Desempeño global</h2><p style="font-size:2rem;color:#3730a3"><strong>${result.score}/100</strong></p><p>${escapeHtml(result.summary)}</p><h2>Áreas exploradas</h2><table><tbody>${domains}</tbody></table><h2>Uso responsable</h2><p>Los resultados pueden verse afectados por edad, escolaridad, idioma, fatiga, ansiedad, tiempo disponible, entorno y ayuda externa. Si existe una preocupación sobre aprendizaje o desarrollo, consulta con un profesional cualificado que realice una evaluación estandarizada.</p></main></body></html>`;
  }

  function showResult() {
    const totals = Object.fromEntries(Object.keys(config.domains).map((key) => [key, 0]));
    const hits = Object.fromEntries(Object.keys(config.domains).map((key) => [key, 0]));
    config.questions.forEach((question, index) => { totals[question.d] += 1; if (answers[index] === question.a) hits[question.d] += 1; });
    const byDomain = Object.fromEntries(Object.keys(totals).map((key) => [key, Math.round((hits[key] / totals[key]) * 100)]));
    const score = Math.round((Object.values(hits).reduce((sum, value) => sum + value, 0) / config.questions.length) * 100);
    const summary = score >= 75 ? "Mostró precisión alta en estos ejercicios. El resultado solo describe esta sesión." : score >= 45 ? "Mostró un desempeño mixto entre las áreas exploradas. El resultado solo describe esta sesión." : "Hubo dificultades en varios ejercicios. Las condiciones de realización pueden influir de forma importante.";
    const result = { name: $("participantName").value.trim(), age: $("participantAge").value, score, byDomain, summary };
    $("test").classList.add("iq-hidden");
    $("result").classList.remove("iq-hidden");
    $("resultScore").textContent = `${score}/100`;
    $("resultSummary").textContent = summary;
    $("domainResults").innerHTML = Object.entries(byDomain).map(([key, value]) => `<div class="iq-domain"><strong>${escapeHtml(domainName(key))}</strong><div class="iq-bar"><span style="width:${value}%"></span></div><span>${value}/100</span></div>`).join("");
    localStorage.removeItem(storageKey);
    const status = $("paymentStatus");
    $("paymentBtn").addEventListener("click", () => {
      window.pushAnalyticsEvent?.("begin_checkout", { test_type: "habilidades_cognitivas", audience: config.audience, value: 1, currency: "USD", payment_provider: "paypal" });
      const paymentWindow = window.open(window.PaidReport?.PAYMENT_URL, "_blank", "noopener,noreferrer");
      if (!paymentWindow) window.location.href = window.PaidReport?.PAYMENT_URL;
      $("confirmPaymentBtn").classList.remove("iq-hidden");
      status.textContent = "Cuando termines el pago de $1, vuelve a esta pestaña y pulsa “Ya completé el pago”.";
    }, { once: true });
    $("confirmPaymentBtn").addEventListener("click", () => {
      $("downloadBtn").classList.remove("iq-hidden");
      status.textContent = "El resultado imprimible está listo para abrir y guardar como PDF.";
    });
    $("downloadBtn").addEventListener("click", () => {
      window.pushAnalyticsEvent?.("report_download", { test_type: "habilidades_cognitivas", audience: config.audience, delivery_method: "local_print_to_pdf" });
      const reportWindow = window.open("", "_blank", "noopener,noreferrer");
      if (!reportWindow) return window.alert("Permite las ventanas emergentes para descargar el resultado.");
      reportWindow.document.write(reportHtml(result)); reportWindow.document.close(); reportWindow.focus(); window.setTimeout(() => reportWindow.print(), 300);
    });
    $("result").focus(); window.scrollTo(0, 0);
  }

  $("consent").addEventListener("change", () => { $("startBtn").disabled = !$("consent").checked; });
  $("startBtn").addEventListener("click", () => {
    const age = Number($("participantAge").value);
    if (!$("participantName").value.trim() || !age || age < config.minAge || age > config.maxAge) return window.alert(config.validationMessage);
    $("welcome").classList.add("iq-hidden"); $("test").classList.remove("iq-hidden"); renderQuestion(); window.scrollTo(0, 0);
  });
  $("previousBtn").addEventListener("click", () => { if (current > 0) { current -= 1; renderQuestion(); } });
  $("nextBtn").addEventListener("click", () => { if (answers[current] === null) return; if (current === config.questions.length - 1) showResult(); else { current += 1; renderQuestion(); } });
  $("restartBtn").addEventListener("click", () => { localStorage.removeItem(storageKey); location.reload(); });
})();
