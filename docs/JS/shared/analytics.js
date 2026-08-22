/*
 * Medición opcional y respetuosa con la privacidad.
 * Sustituye el valor vacío por el ID G-... de la propiedad GA4 cuando esté disponible.
 * No se envían respuestas de cuestionarios, diagnósticos ni datos personales.
 */
(() => {
  const measurementId = "";
  if (!/^G-[A-Z0-9]+$/i.test(measurementId)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link || typeof window.gtag !== "function") return;
    const href = link.getAttribute("href") || "";
    if (/Examenes|formulario-de-acceso-a-tests|test-psicologicos-gratis/i.test(href)) {
      window.gtag("event", "begin_questionnaire", {
        questionnaire_path: href,
        page_path: window.location.pathname
      });
    }
  });
})();
