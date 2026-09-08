/*
 * Medición respetuosa con la privacidad para Tests Neurodivergentes Online.
 * No se envían respuestas, puntuaciones, diagnósticos ni datos personales.
 */
(() => {
  const measurementId = "G-PTW3PWR4VN";
  const testVersion = "2026-09";

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.pushAnalyticsEvent = function (eventName, params = {}) {
    const safeParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== "")
    );

    if (window.__GTM_ACTIVE__) {
      window.dataLayer.push({ event: eventName, ...safeParams });
      return;
    }

    window.gtag("event", eventName, safeParams);
  };

  if (!/^G-[A-Z0-9]+$/i.test(measurementId)) return;

  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500
  });
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (/Examenes|formulario-de-acceso-a-tests|test-psicologicos-gratis/i.test(href)) {
      window.pushAnalyticsEvent("begin_questionnaire", {
        questionnaire_path: href,
        page_path: window.location.pathname
      });
    }
  });

  const path = window.location.pathname;
  const isAdultTest = /test-gratuito-de-tdah-para-adultos/i.test(path);
  const isChildTest = /test-gratuito-de-tdah-en-niñ|test-gratuito-de-tdah-en-nino/i.test(path);
  const testContext = isAdultTest
    ? { test_type: "tdah", audience: "adulto", test_version: testVersion }
    : isChildTest
      ? { test_type: "tdah", audience: "infantil", test_version: testVersion }
      : null;

  if (testContext) {
    window.pushAnalyticsEvent("view_test", { ...testContext, page_path: path });
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    const url = new URL(href, window.location.href);
    const testName = (url.searchParams.get("test") || "").toLowerCase();
    const audience = url.searchParams.get("tipo");

    if (/formulario-de-acceso-a-tests/i.test(url.pathname) && (testName || audience)) {
      window.pushAnalyticsEvent("test_entry_click", {
        test_type: testName === "tdah" ? "tdah" : "otro",
        audience: audience === "adulto" || audience === "infantil" ? audience : "no_especificada",
        test_version: testVersion,
        cta_location: "home_test_grid",
        cta_id: "access-test"
      });
    }
  });
})();
