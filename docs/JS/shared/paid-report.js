(() => {
  "use strict";

  const PAYMENT_URL = "https://www.paypal.com/ncp/payment/3KR8XRK6WSZ7N";

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function openPayment() {
    const paymentWindow = window.open(PAYMENT_URL, "_blank", "noopener,noreferrer");
    if (!paymentWindow) {
      window.location.href = PAYMENT_URL;
    }
  }

  function buildReportMarkup(report) {
    const areas = report.sections
      .map(
        (section) => `
          <tr>
            <th scope="row">${escapeHtml(section.title)}</th>
            <td>${escapeHtml(section.meta)}</td>
            <td><strong>${escapeHtml(section.normalized)}/100</strong></td>
          </tr>
        `
      )
      .join("");

    return `
      <!doctype html>
      <html lang="es">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>${escapeHtml(report.title)}</title>
          <style>
            :root { color-scheme: light; font-family: Arial, Helvetica, sans-serif; color: #172033; background: #eef2f7; }
            * { box-sizing: border-box; }
            body { margin: 0; padding: 2rem 1rem; }
            main { width: min(100%, 820px); margin: 0 auto; padding: 2.25rem; background: #fff; border: 1px solid #dbe3ee; box-shadow: 0 16px 40px rgba(15, 23, 42, .08); }
            h1 { margin: 0; color: #102a56; font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.1; }
            h2 { margin: 2rem 0 .65rem; color: #1d4ed8; font-size: 1.25rem; }
            p { line-height: 1.65; }
            .meta { margin: .6rem 0 1.75rem; color: #64748b; font-size: .92rem; }
            .notice { margin: 1.5rem 0; padding: 1rem 1.1rem; border-left: 4px solid #f59e0b; background: #fff7ed; color: #7c2d12; line-height: 1.6; }
            .score { display: grid; grid-template-columns: 1fr auto; gap: 1rem; align-items: center; padding: 1.25rem; border-radius: 1rem; background: #eff6ff; border: 1px solid #bfdbfe; }
            .score strong { color: #1d4ed8; font-size: 2.5rem; }
            .profile { padding: 1rem 1.1rem; border-radius: 1rem; background: #f8fafc; border: 1px solid #e2e8f0; }
            table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
            th, td { padding: .8rem .65rem; border-bottom: 1px solid #e2e8f0; text-align: left; vertical-align: top; }
            th { color: #334155; font-size: .9rem; }
            .actions { display: flex; gap: .75rem; flex-wrap: wrap; margin: 2rem 0 0; }
            button { padding: .8rem 1rem; border: 0; border-radius: .75rem; background: #1d4ed8; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
            .secondary { background: #e2e8f0; color: #0f172a; }
            .footer { margin-top: 2rem; color: #64748b; font-size: .82rem; line-height: 1.6; }
            @media print {
              body { padding: 0; background: #fff; }
              main { width: 100%; padding: 0; border: 0; box-shadow: none; }
              .actions { display: none; }
              .notice { break-inside: avoid; }
              h1, h2, .score, .profile, table { break-inside: avoid; }
            }
          </style>
        </head>
        <body>
          <main>
            <p class="meta">Tests Neurodivergentes Online · ${escapeHtml(report.audience)} · ${escapeHtml(report.date)}</p>
            <h1>${escapeHtml(report.title)}</h1>
            <p class="meta">Informe generado localmente en este dispositivo. No se enviaron respuestas a un servidor.</p>
            <div class="notice"><strong>Informe orientativo, no diagnóstico.</strong><br>Este documento organiza los resultados del cuestionario y no confirma ni descarta TDAH. Una evaluación profesional debe considerar historia, contexto, funcionamiento y otras posibles explicaciones.</div>
            <section class="score" aria-labelledby="score-title">
              <div><h2 id="score-title">Puntaje general</h2><p>${escapeHtml(report.bandLabel)}</p></div>
              <strong>${escapeHtml(report.finalScore)}/100</strong>
            </section>
            <section class="profile" aria-labelledby="profile-title">
              <h2 id="profile-title">Lectura orientativa del perfil</h2>
              <p><strong>${escapeHtml(report.profileLabel)}</strong></p>
              <p>${escapeHtml(report.profileDescription)}</p>
            </section>
            <section aria-labelledby="areas-title">
              <h2 id="areas-title">Puntajes por área</h2>
              <table>
                <thead><tr><th>Área</th><th>Qué explora</th><th>Puntaje</th></tr></thead>
                <tbody>${areas}</tbody>
              </table>
            </section>
            <section aria-labelledby="next-title">
              <h2 id="next-title">Cómo usar este resultado</h2>
              <p>${escapeHtml(report.nextSteps)}</p>
              <p>Si las dificultades son persistentes o afectan el estudio, trabajo, convivencia, relaciones o autocuidado, considera conversar con un profesional cualificado. Si existe riesgo inmediato, busca atención urgente en los servicios de tu localidad.</p>
            </section>
            <p class="footer">Fuentes de referencia: <a href="https://www.cdc.gov/adhd/diagnosis/index.html">CDC — diagnóstico del TDAH</a> y <a href="https://www.nimh.nih.gov/health/publications/attention-deficit-hyperactivity-disorder-what-you-need-to-know">NIMH — información sobre TDAH</a>. Este cuestionario propio no cuenta con validación clínica publicada ni utiliza puntos de corte diagnósticos.</p>
            <div class="actions"><button type="button" onclick="window.print()">Guardar como PDF</button><button type="button" class="secondary" onclick="window.close()">Cerrar informe</button></div>
          </main>
        </body>
      </html>
    `;
  }

  function preparePdf(report) {
    const reportWindow = window.open("", "_blank", "noopener,noreferrer");
    if (!reportWindow) {
      window.alert("Permite las ventanas emergentes para preparar el informe PDF.");
      return;
    }

    reportWindow.document.open();
    reportWindow.document.write(buildReportMarkup(report));
    reportWindow.document.close();
    reportWindow.focus();
    window.setTimeout(() => reportWindow.print(), 350);
  }

  function attach({ paymentButton, confirmationButton, pdfButton, statusElement, report }) {
    paymentButton?.addEventListener("click", () => {
      openPayment();
      if (confirmationButton) {
        confirmationButton.classList.remove("hidden");
      }
      if (statusElement) {
        statusElement.textContent = "Cuando termines el pago, vuelve a esta pestaña y pulsa “Ya completé el pago”.";
      }
    });

    confirmationButton?.addEventListener("click", () => {
      if (pdfButton) {
        pdfButton.classList.remove("hidden");
      }
      if (statusElement) {
        statusElement.textContent = "El informe se prepara localmente. Pulsa el botón para abrirlo y elige “Guardar como PDF” en la ventana de impresión.";
      }
      confirmationButton.setAttribute("aria-pressed", "true");
    });

    pdfButton?.addEventListener("click", () => preparePdf(report));
  }

  window.PaidReport = { PAYMENT_URL, attach };
})();
