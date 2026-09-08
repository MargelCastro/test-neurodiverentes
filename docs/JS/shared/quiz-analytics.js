(() => {
  const STORAGE_PREFIX = "neurodivergentes:analytics:";

  function create(context) {
    const base = { ...context, test_version: "2026-09" };
    const emit = (eventName, params = {}) => window.pushAnalyticsEvent?.(eventName, { ...base, ...params });
    const once = (key, eventName, params = {}) => {
      const storageKey = `${STORAGE_PREFIX}${base.audience}:${key}`;
      if (sessionStorage.getItem(storageKey)) return;
      sessionStorage.setItem(storageKey, "1");
      emit(eventName, params);
    };

    return {
      start: () => once("questionnaire_start", "questionnaire_start"),
      progress: (percent) => once(`progress_${percent}`, "questionnaire_progress", { progress_percent: percent }),
      complete: () => once("questionnaire_complete", "questionnaire_complete"),
      score: () => once("score_view", "score_view", { result_access: "public_score_only" }),
      offer: () => once("report_offer_view", "report_offer_view", { report_type: "informe_completo_pdf" })
    };
  }

  window.QuizAnalytics = { create };
})();
