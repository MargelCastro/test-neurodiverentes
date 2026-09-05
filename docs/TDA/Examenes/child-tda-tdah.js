window.SiteNavigation.init();

const questionGroups = [
  {
    id: "A",
    title: "Sección A - Inatención",
    meta: "Foco, escucha y seguimiento",
    items: [
      "¿Le cuesta mantener la atención en tareas escolares, juegos o explicaciones largas?",
      "¿Parece no escuchar cuando se le habla directamente?",
      "¿Se distrae con facilidad por ruidos, movimientos o estímulos alrededor?",
      "¿Comete errores por descuido en cuadernos, ejercicios o instrucciones?",
      "¿Empieza actividades pero las deja a medias sin terminarlas?",
      "¿Olvida instrucciones de varios pasos aunque se le hayan explicado bien?",
      "¿Pierde con frecuencia útiles, cuadernos, juguetes u otros objetos necesarios?",
      "¿Necesita recordatorios repetidos para terminar una tarea sencilla?",
      "¿Evita o rechaza tareas que requieren esfuerzo mental sostenido?",
      "¿Cambia de una actividad a otra sin cerrar la anterior?",
      "¿Olvida lo que iba a hacer al cambiar de habitación, clase o tarea?",
      "¿Le cuesta seguir el hilo de una historia, clase o conversación?"
    ]
  },
  {
    id: "B",
    title: "Sección B - Hiperactividad e Impulsividad",
    meta: "Movimiento, espera e impulsos",
    items: [
      "¿Mueve constantemente manos, pies o se balancea en el asiento?",
      "¿Se levanta cuando debería permanecer sentado?",
      "¿Corre, salta o trepa en momentos en que no corresponde?",
      "¿Le cuesta jugar, leer o hacer actividades tranquilas en silencio?",
      "¿Da la impresión de estar \"impulsado por un motor\" casi todo el tiempo?",
      "¿Habla más de lo esperado para su edad o interrumpe con frecuencia?",
      "¿Responde antes de que terminen de hacerle la pregunta?",
      "¿Interrumpe juegos, conversaciones o actividades de otros niños?",
      "¿Tiene mucha dificultad para esperar su turno?",
      "¿Toca cosas sin permiso o actúa antes de pedir autorización?",
      "¿Hace cosas sin pensar en la seguridad o en las consecuencias?",
      "¿Se desespera con facilidad en filas, cambios de actividad o esperas cortas?"
    ]
  },
  {
    id: "C",
    title: "Sección C - Escuela y Organización",
    meta: "Tareas, materiales y rendimiento",
    items: [
      "¿Olvida llevar o devolver tareas, cuadernos o materiales escolares?",
      "¿Mantiene mochila, escritorio o área de estudio muy desordenados?",
      "¿Subestima el tiempo necesario para terminar tareas o trabajos?",
      "¿Necesita supervisión constante para empezar los deberes?",
      "¿Se bloquea cuando debe organizar un proyecto o una tarea con varios pasos?",
      "¿Deja tareas para última hora aunque haya tenido tiempo suficiente?",
      "¿Le cuesta copiar instrucciones completas del pizarrón o cuaderno?",
      "¿Pasa de un ejercicio a otro sin terminar el primero?",
      "¿Pierde puntos por no leer bien las instrucciones completas?",
      "¿Su rendimiento baja por distracciones más que por falta de capacidad?",
      "¿Olvida entregar tareas aun cuando ya están hechas?",
      "¿Necesita ayuda extra para seguir la rutina de mañana o prepararse para la escuela?"
    ]
  },
  {
    id: "D",
    title: "Sección D - Autorregulación y Convivencia",
    meta: "Emociones, reglas y relaciones",
    items: [
      "¿Se frustra muy rápido ante correcciones o pequeños errores?",
      "¿Tiene cambios bruscos de humor cuando se le interrumpe o limita?",
      "¿Le cuesta detener una conducta aunque ya se le haya pedido varias veces?",
      "¿Invade el espacio personal de otros niños o adultos sin darse cuenta?",
      "¿Tiene dificultad para respetar reglas en juegos grupales?",
      "¿Discute o se mete en problemas por impaciencia o interrupciones?",
      "¿Olvida acuerdos o reglas de casa poco después de haberlos hablado?",
      "¿Dice o hace cosas sin pensar si pueden molestar a otros?",
      "¿Reacciona con intensidad excesiva ante frustraciones pequeñas?",
      "¿Tiene dificultad para hacer transiciones tranquilas entre juego, comida, estudio o sueño?",
      "¿Los adultos deben redirigirlo muchas veces al día para que retome lo que estaba haciendo?",
      "¿Sus amistades o su convivencia se ven afectadas por impulsividad, distracción o inquietud?"
    ]
  },
  {
    id: "E",
    title: "Sección E - Persistencia Clínica",
    meta: "Casa, escuela y consistencia del patrón",
    items: [
      "¿Estas dificultades aparecen de forma repetida en casa?",
      "¿Estas dificultades también aparecen en la escuela o colegio?",
      "¿Se observan también en actividades con familiares, visitas, deportes o grupos?",
      "¿Más de un adulto nota el mismo patrón de dificultades?",
      "¿Estas conductas llevan presentes 6 meses o más?",
      "¿Ya se notaban antes de los 12 años?",
      "¿Parecen más intensas que en otros niños de su misma edad?",
      "¿Afectan el aprendizaje, las calificaciones o el trabajo escolar?",
      "¿Afectan amistades, juegos en grupo o relaciones con compañeros?",
      "¿Complican las rutinas familiares diarias o el cumplimiento de reglas?",
      "¿Siguen apareciendo incluso cuando duerme bien y tiene una rutina estable?",
      "¿Forman un patrón constante y no solo episodios aislados?"
    ]
  }
];

const questions = questionGroups.flatMap((group) =>
  group.items.map((text) => ({
    section: group.id,
    title: group.title,
    meta: group.meta,
    text
  }))
);

const options = [
  { label: "Nunca", value: 0 },
  { label: "Rara vez", value: 1 },
  { label: "Algunas veces", value: 2 },
  { label: "Frecuentemente", value: 3 },
  { label: "Casi siempre", value: 4 }
];

const TEST_ID = "tdah-infantil";
const DIRECTORY_URL = "../../test-psicologicos-gratis.html";
const testStorage = window.TestStorage.create({
  testId: TEST_ID,
  totalQuestions: questions.length,
  validAnswerValues: options.map((option) => option.value)
});

let currentIndex = 0;
let answers = Array(questions.length).fill(null);
let startedAt = new Date().toISOString();
let progressCompleted = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const currentEl = document.getElementById("current");
const totalQuestionsEl = document.getElementById("totalQuestions");
const progressEl = document.getElementById("progress");
const quizStatusEl = document.getElementById("quizStatus");
const sectionNameEl = document.getElementById("sectionName");
const questionMetaEl = document.getElementById("questionMeta");
const answeredCountEl = document.getElementById("answeredCount");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const viewResultsBtn = document.getElementById("viewResultsBtn");
const resultEl = document.getElementById("result");
const quizCardEl = document.getElementById("quizCard");
const guardianDisclaimerEl = document.getElementById("guardianDisclaimer");
const closeGuardianDisclaimerBtn = document.getElementById("closeGuardianDisclaimer");
const pauseOverlayEl = document.getElementById("pauseOverlay");
const pauseSummaryEl = document.getElementById("pauseSummary");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const pauseExitBtn = document.getElementById("pauseExitBtn");
const exitBtn = document.getElementById("exitBtn");
const restartQuizBtn = document.getElementById("restartQuizBtn");
const desktopViewport = window.matchMedia("(min-width: 1024px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const {
  focusElement,
  getScrollBehavior,
  handleDialogKeydown
} = window.TestAccessibility;
let dialogTrigger = null;

totalQuestionsEl.textContent = questions.length;

function scrollBehavior() {
  return getScrollBehavior(reducedMotion);
}

function focusQuestion() {
  focusElement(questionEl);
}

function clearSavedProgress() {
  testStorage.clear();
}

function loadSavedProgress() {
  const progress = testStorage.load();

  if (!progress) {
    return false;
  }

  currentIndex = progress.currentQuestion;
  answers = progress.answers;
  startedAt = progress.startedAt;
  progressCompleted = progress.completed;
  return true;
}

function saveProgress(completed = progressCompleted) {
  progressCompleted = completed;
  testStorage.save({
    currentQuestion: currentIndex,
    answers,
    startedAt,
    completed: progressCompleted
  });
}

function countAnswered() {
  return answers.filter((answer) => answer !== null).length;
}

function isTestComplete() {
  return countAnswered() === questions.length;
}

function syncDesktopScroll() {
  const disclaimerVisible = Boolean(guardianDisclaimerEl && !guardianDisclaimerEl.classList.contains("hidden"));
  const pauseVisible = !pauseOverlayEl.classList.contains("hidden");
  document.body.classList.toggle("disclaimer-open", disclaimerVisible);
  document.body.classList.toggle("pause-open", pauseVisible);
  const shouldLockScroll =
    disclaimerVisible ||
    pauseVisible ||
    (desktopViewport.matches && resultEl.classList.contains("hidden"));
  document.body.classList.toggle("quiz-lock-scroll", shouldLockScroll);
}

function pauseTest() {
  saveProgress(progressCompleted);
  pauseSummaryEl.textContent = `Llevas ${countAnswered()} de ${questions.length} preguntas respondidas.`;
  dialogTrigger = document.activeElement;
  pauseOverlayEl.classList.remove("hidden");
  pauseOverlayEl.setAttribute("aria-hidden", "false");
  syncDesktopScroll();
  requestAnimationFrame(() => resumeBtn.focus());
}

function resumeTest() {
  pauseOverlayEl.classList.add("hidden");
  pauseOverlayEl.setAttribute("aria-hidden", "true");
  syncDesktopScroll();

  if (dialogTrigger instanceof HTMLElement) {
    dialogTrigger.focus();
  }
}

function exitToDirectory() {
  saveProgress(progressCompleted);
  window.location.href = DIRECTORY_URL;
}

function requestRestart() {
  const hasProgress = countAnswered() > 0 || progressCompleted;

  if (
    hasProgress &&
    !window.confirm("¿Deseas reiniciar el test? Se eliminarán todas las respuestas guardadas.")
  ) {
    return;
  }

  restartTest();
}

function closeGuardianDisclaimer() {
  if (!guardianDisclaimerEl) {
    return;
  }

  guardianDisclaimerEl.classList.add("hidden");
  guardianDisclaimerEl.setAttribute("aria-hidden", "true");
  syncDesktopScroll();
  focusQuestion();
}

function scoreTone(score) {
  if (score <= 35) {
    return {
      shortLabel: "Indicadores bajos",
      fillClass: "bg-emerald-800",
      borderClass: "border-emerald-400",
      surfaceClass: "border-emerald-500/40 bg-emerald-950/30",
      titleClass: "text-emerald-100",
      metaClass: "text-emerald-200/75",
      scoreClass: "text-emerald-300",
      chipClass: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
    };
  }

  if (score <= 45) {
    return {
      shortLabel: "Indicadores levemente elevados",
      fillClass: "bg-amber-800",
      borderClass: "border-amber-300",
      surfaceClass: "border-amber-500/40 bg-amber-950/25",
      titleClass: "text-amber-100",
      metaClass: "text-amber-200/75",
      scoreClass: "text-amber-300",
      chipClass: "border-amber-400/30 bg-amber-500/10 text-amber-200"
    };
  }

  if (score <= 60) {
    return {
      shortLabel: "Indicadores elevados",
      fillClass: "bg-orange-800",
      borderClass: "border-orange-400",
      surfaceClass: "border-orange-500/40 bg-orange-950/25",
      titleClass: "text-orange-100",
      metaClass: "text-orange-200/75",
      scoreClass: "text-orange-300",
      chipClass: "border-orange-400/30 bg-orange-500/10 text-orange-200"
    };
  }

  return {
    shortLabel: "Indicadores muy elevados",
    fillClass: "bg-red-800",
    borderClass: "border-red-400",
    surfaceClass: "border-red-500/40 bg-red-950/25",
    titleClass: "text-red-100",
    metaClass: "text-red-200/75",
    scoreClass: "text-red-300",
    chipClass: "border-red-400/30 bg-red-500/10 text-red-200"
  };
}

function resultBand(score) {
  const tone = scoreTone(score);

  if (score <= 35) {
    return {
      label: "Indicadores bajos",
      description: "Las respuestas muestran una presencia baja de indicadores relacionados con atención, hiperactividad e impulsividad.",
      ...tone
    };
  }

  if (score <= 45) {
    return {
      label: "Indicadores levemente elevados",
      description: "Las respuestas muestran algunos indicadores levemente elevados que conviene observar en casa, escuela y otras actividades.",
      ...tone
    };
  }

  if (score <= 60) {
    return {
      label: "Indicadores elevados relacionados con TDAH",
      description: "Las respuestas muestran indicadores elevados relacionados con TDAH. Conviene comentarlos con un profesional infantil cualificado.",
      ...tone
    };
  }

  return {
    label: "Indicadores muy elevados relacionados con TDAH",
    description: "Las respuestas muestran indicadores muy elevados relacionados con TDAH. Se recomienda solicitar una evaluación profesional infantil.",
    ...tone
  };
}

function inferSubtype(metrics) {
  const { attention, hyperactivity, school, regulation } = metrics;
  const attentionLead = attention - hyperactivity;

  if (attentionLead >= 10) {
    return "TDA";
  }

  if (attentionLead >= 6 && school >= regulation) {
    return "TDA";
  }

  return "TDAH";
}

function sectionScores() {
  let offset = 0;

  return questionGroups.map((group) => {
    const start = offset;
    const end = start + group.items.length;
    offset = end;
    const raw = answers.slice(start, end).reduce((sum, value) => sum + value, 0);
    const normalized = Math.round((raw / (group.items.length * 4)) * 100);

    return {
      id: group.id,
      title: group.title,
      meta: group.meta,
      normalized,
      tone: scoreTone(normalized)
    };
  });
}

function profileInterpretation(finalScore, sections) {
  const sectionMap = Object.fromEntries(sections.map((section) => [section.id, section]));
  const attention = sectionMap.A.normalized;
  const hyperactivity = sectionMap.B.normalized;
  const school = sectionMap.C.normalized;
  const regulation = sectionMap.D.normalized;
  const contexts = sectionMap.E.normalized;
  const metrics = {
    attention,
    hyperactivity,
    school,
    regulation,
    contexts
  };
  const subtype = finalScore <= 35 ? null : inferSubtype(metrics);
  const attentionHigh = attention >= 46;
  const hyperactivityHigh = hyperactivity >= 46;
  const schoolHigh = school >= 46;
  const regulationHigh = regulation >= 46;
  const supportStrong = school >= 46 && contexts >= 46;
  const supportPartial = school >= 36 || contexts >= 36;
  const tone = scoreTone(Math.max(finalScore, attention, hyperactivity, school, regulation));
  let label = "Patrón de respuestas sin predominio claro";
  let description = "Las respuestas no muestran un predominio claro entre indicadores de inatención e hiperactividad/impulsividad.";

  if (finalScore <= 35 && !attentionHigh && !hyperactivityHigh) {
    label = "Indicadores bajos en las áreas principales";
    description = "Las respuestas muestran indicadores bajos de inatención e hiperactividad/impulsividad.";
  } else if (finalScore <= 45) {
    if (attention > hyperactivity + 8) {
      label = "Indicadores leves con mayor presencia inatenta";
      description = "Los indicadores leves aparecen con mayor frecuencia en atención, escucha y seguimiento.";
    } else if (hyperactivity > attention + 8) {
      label = "Indicadores leves con mayor presencia hiperactiva";
      description = "Los indicadores leves aparecen con mayor frecuencia en hiperactividad, impulsividad y dificultad para esperar.";
    } else {
      label = "Indicadores leves mixtos";
      description = "Los indicadores leves se distribuyen entre atención, hiperactividad e impulsividad.";
    }
  } else if (attentionHigh && hyperactivityHigh) {
    label = "Indicadores elevados en atención e hiperactividad";
    description = "Las áreas de atención e hiperactividad/impulsividad presentan elevación al mismo tiempo.";
  } else if (attentionHigh) {
    label = "Indicadores elevados con mayor presencia inatenta";
    description = "Los indicadores de atención, seguimiento y organización tienen mayor presencia que la inquietud motora.";
  } else if (hyperactivityHigh) {
    label = "Indicadores elevados con mayor presencia hiperactiva/impulsiva";
    description = "Los indicadores de inquietud, impulsividad y dificultad para esperar tienen mayor presencia.";
  } else if (schoolHigh) {
    label = "Indicadores elevados en el área escolar";
    description = "Las respuestas sobre tareas, materiales y funcionamiento escolar presentan una elevación particular.";
  } else if (attention >= 36 || hyperactivity >= 36) {
    label = "Indicadores parciales sin predominio claro";
    description = "Existe elevación parcial en atención o hiperactividad, sin un predominio definido.";
  }

  let supportText = "La confirmación del patrón debe revisar casa, escuela y el impacto funcional para la edad.";

  if (supportStrong) {
    supportText = "Además, el impacto escolar y la presencia en varios entornos también salen elevadas, lo que refuerza la conveniencia de valoración pediátrica o psicológica.";
  } else if (supportPartial) {
    supportText = "El impacto escolar o la presencia en varios entornos muestran señales parciales, así que conviene contrastarlo con familia y escuela.";
  } else if (finalScore > 45) {
    supportText = "Aunque el puntaje general es alto, todavía hace falta confirmar que el patrón se sostenga en distintos entornos.";
  }

  if (regulationHigh) {
    supportText += " También aparecen dificultades de autorregulación y convivencia.";
  }

  return {
    label,
    description: `${description} ${supportText}`,
    tone,
    subtype,
    metrics
  };
}

function hideResult() {
  resultEl.classList.add("hidden");
  resultEl.innerHTML = "";
  syncDesktopScroll();
}

function renderQuestion() {
  const currentQuestion = questions[currentIndex];
  const answered = countAnswered();
  const currentAnswered = answers[currentIndex] !== null;
  const complete = isTestComplete();

  questionEl.textContent = currentQuestion.text;
  currentEl.textContent = currentIndex + 1;
  sectionNameEl.textContent = currentQuestion.title;
  questionMetaEl.textContent = currentQuestion.meta;
  answeredCountEl.textContent = `${answered} respondidas`;
  const progressValue = Math.round(((currentIndex + 1) / questions.length) * 100);
  progressEl.style.width = `${progressValue}%`;
  progressEl.setAttribute("aria-valuenow", String(progressValue));
  progressEl.setAttribute(
    "aria-valuetext",
    `Pregunta ${currentIndex + 1} de ${questions.length}`
  );
  quizStatusEl.textContent = `Pregunta ${currentIndex + 1} de ${questions.length}. ${answered} respondidas. ${currentQuestion.title}.`;

  optionsEl.innerHTML = "";

  options.forEach((option, optionIndex) => {
    const selected = answers[currentIndex] === option.value;
    const button = document.createElement("button");

    button.type = "button";
    button.className = [
      "touch-target flex w-full items-center justify-center rounded-2xl border p-4 text-center transition",
      "sm:p-5",
      selected
        ? "border-blue-400 bg-blue-600 shadow-lg shadow-blue-950/40"
        : "border-slate-700 bg-slate-800 hover:bg-slate-700"
    ].join(" ");

    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(selected));
    button.tabIndex = selected || (answers[currentIndex] === null && optionIndex === 0) ? 0 : -1;
    button.innerHTML = `
      <span class="text-base font-semibold sm:text-lg">${option.label}</span>
    `;

    button.addEventListener("click", () => {
      answers[currentIndex] = option.value;
      saveProgress(false);
      hideResult();
      renderQuestion();
      optionsEl.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
    });

    button.addEventListener("keydown", (event) => {
      const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
      const backward = event.key === "ArrowUp" || event.key === "ArrowLeft";

      if (!forward && !backward && event.key !== "Home" && event.key !== "End") {
        return;
      }

      event.preventDefault();
      let targetIndex = optionIndex;

      if (forward) {
        targetIndex = (optionIndex + 1) % options.length;
      } else if (backward) {
        targetIndex = (optionIndex - 1 + options.length) % options.length;
      } else if (event.key === "Home") {
        targetIndex = 0;
      } else {
        targetIndex = options.length - 1;
      }

      optionsEl.querySelectorAll('[role="radio"]')[targetIndex].click();
    });

    optionsEl.appendChild(button);
  });

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = !currentAnswered || currentIndex === questions.length - 1;
  nextBtn.textContent =
    currentIndex === questions.length - 1
      ? currentAnswered
        ? "Completado"
        : "Ultima pregunta"
      : "Siguiente";

  if (viewResultsBtn) {
    viewResultsBtn.disabled = !complete;
  }
}

function showResult({ persist = true } = {}) {
  if (!isTestComplete()) {
    return;
  }

  const totalRaw = answers.reduce((sum, value) => sum + value, 0);
  const maxRaw = questions.length * 4;
  const finalScore = Math.round((totalRaw / maxRaw) * 100);
  const sections = sectionScores();
  const profile = profileInterpretation(finalScore, sections);
  const band = resultBand(finalScore);
  const report = {
    title: "Informe orientativo infantil de TDAH",
    audience: "Cuestionario infantil para madres, padres o tutores",
    date: new Intl.DateTimeFormat("es-419", { dateStyle: "long" }).format(new Date()),
    finalScore,
    bandLabel: band.label,
    profileLabel: profile.label,
    profileDescription: profile.description,
    sections: sections.map(({ title, meta, normalized }) => ({ title, meta, normalized })),
    nextSteps: "Comparte ejemplos de casa y escuela, y utiliza los puntajes para preparar preguntas para pediatría, psicología u otro profesional cualificado. El resultado no confirma ni descarta TDAH."
  };

  if (persist) {
    saveProgress(true);
  }

  resultEl.classList.remove("hidden");
  resultEl.innerHTML = `
    <h2 class="text-2xl font-bold sm:text-3xl">Puntajes del cuestionario</h2>
    <p class="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
      Aquí puedes consultar únicamente las puntuaciones. La explicación detallada y la lectura orientativa se reservan para el informe completo.
    </p>

    <div class="mt-5 rounded-3xl border ${band.borderClass} ${band.fillClass} p-5">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="text-sm uppercase tracking-[0.2em] text-white/80">Puntaje general</p>
          <p class="mt-2 text-3xl font-bold sm:text-4xl">${finalScore}/100</p>
        </div>
      </div>
    </div>

    <div class="mt-6">
      <h3 class="text-lg font-semibold">Puntajes por área</h3>
      <div class="mt-3 grid gap-3 md:grid-cols-2">
        ${sections
          .map(
            (section) => `
              <div class="rounded-2xl border ${section.tone.surfaceClass} p-4">
                <p class="text-sm font-semibold ${section.tone.titleClass}">${section.title}</p>
                <p class="mt-1 text-xs uppercase tracking-[0.18em] ${section.tone.metaClass}">${section.meta}</p>
                <p class="mt-3 text-3xl font-bold ${section.tone.scoreClass}">${section.normalized}/100</p>
              </div>
            `
          )
          .join("")}
      </div>
    </div>

    <div class="mt-6 rounded-3xl border border-blue-400/30 bg-blue-950/30 p-5">
      <p class="text-sm uppercase tracking-[0.2em] text-blue-200">Informe completo en PDF</p>
      <h3 class="mt-2 text-xl font-bold text-white">Obtén la explicación detallada de los puntajes</h3>
      <p class="mt-2 text-sm leading-relaxed text-slate-300">
        El informe incluye la lectura orientativa del perfil, el detalle de cada área, límites del cuestionario y preguntas útiles para conversar con profesionales y docentes.
      </p>
      <div class="mt-4 grid gap-3 sm:grid-cols-2">
        <button id="payReportBtn" type="button" class="touch-target rounded-2xl bg-blue-600 px-4 py-4 text-base font-bold text-white">
          Pagar y desbloquear informe
        </button>
        <button id="confirmPaymentBtn" type="button" class="touch-target hidden rounded-2xl bg-emerald-600 px-4 py-4 text-base font-bold text-white">
          Ya completé el pago
        </button>
      </div>
      <button id="pdfReportBtn" type="button" class="touch-target mt-3 hidden w-full rounded-2xl bg-white px-4 py-4 text-base font-bold text-slate-950">
        Preparar informe para guardar como PDF
      </button>
      <p id="paymentStatus" class="mt-3 text-xs leading-relaxed text-slate-400" aria-live="polite">
        El pago se procesa en PayPal. Después de completarlo, vuelve a esta pestaña para preparar el informe.
      </p>
    </div>

    <div class="mt-6 rounded-2xl bg-slate-800 p-4 text-sm leading-relaxed text-slate-300">
      <p class="font-semibold text-white">Aviso importante</p>
      <p class="mt-2">Este resultado es orientativo y no constituye un diagnóstico médico o psicológico. El informe se genera localmente en este dispositivo y debe revisarse con un profesional cualificado.</p>
    </div>

    <div class="mt-6 grid gap-3 sm:grid-cols-3">
      <button id="reviewBtn" type="button" class="touch-target rounded-2xl bg-slate-800 px-4 py-4 text-base font-semibold text-white">
        Revisar respuestas
      </button>
      <button id="restartBtn" type="button" class="touch-target rounded-2xl bg-white px-4 py-4 text-base font-bold text-slate-950">
        Repetir test
      </button>
      <a href="${DIRECTORY_URL}" class="touch-target flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-4 py-4 text-center text-base font-semibold text-white">
        Volver a Evaluaciones
      </a>
    </div>
  `;

  const reviewBtn = document.getElementById("reviewBtn");
  const restartBtn = document.getElementById("restartBtn");
  const payReportBtn = document.getElementById("payReportBtn");
  const confirmPaymentBtn = document.getElementById("confirmPaymentBtn");
  const pdfReportBtn = document.getElementById("pdfReportBtn");
  const paymentStatus = document.getElementById("paymentStatus");

  window.PaidReport.attach({
    paymentButton: payReportBtn,
    confirmationButton: confirmPaymentBtn,
    pdfButton: pdfReportBtn,
    statusElement: paymentStatus,
    report
  });

  syncDesktopScroll();

  reviewBtn.addEventListener("click", () => {
    quizCardEl.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    focusQuestion();
  });

  restartBtn.addEventListener("click", requestRestart);
  resultEl.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  resultEl.focus({ preventScroll: true });
}
function restartTest() {
  currentIndex = 0;
  answers = Array(questions.length).fill(null);
  startedAt = new Date().toISOString();
  progressCompleted = false;
  clearSavedProgress();
  hideResult();
  renderQuestion();
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
  focusQuestion();
}

prevBtn.addEventListener("click", () => {
  if (currentIndex === 0) {
    return;
  }

  currentIndex -= 1;
  saveProgress(false);
  hideResult();
  renderQuestion();
  quizCardEl.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  focusQuestion();
});

nextBtn.addEventListener("click", () => {
  if (answers[currentIndex] === null) {
    return;
  }

  if (currentIndex === questions.length - 1) {
    return;
  }

  currentIndex += 1;
  saveProgress(false);
  hideResult();
  renderQuestion();
  quizCardEl.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  focusQuestion();
});

if (viewResultsBtn) {
  viewResultsBtn.addEventListener("click", () => {
    if (!isTestComplete()) {
      return;
    }

    showResult();
  });
}

pauseBtn.addEventListener("click", pauseTest);
resumeBtn.addEventListener("click", resumeTest);
pauseOverlayEl.addEventListener("keydown", (event) => {
  handleDialogKeydown(event, pauseOverlayEl, resumeTest);
});
pauseExitBtn.addEventListener("click", exitToDirectory);
exitBtn.addEventListener("click", exitToDirectory);
restartQuizBtn.addEventListener("click", requestRestart);

if (typeof desktopViewport.addEventListener === "function") {
  desktopViewport.addEventListener("change", syncDesktopScroll);
} else {
  desktopViewport.addListener(syncDesktopScroll);
}

if (closeGuardianDisclaimerBtn) {
  closeGuardianDisclaimerBtn.addEventListener("click", closeGuardianDisclaimer);
  guardianDisclaimerEl.addEventListener("keydown", (event) => {
    handleDialogKeydown(event, guardianDisclaimerEl, closeGuardianDisclaimer);
  });
}

const progressRestored = loadSavedProgress();

renderQuestion();

if (progressRestored && progressCompleted) {
  showResult({ persist: false });
}

syncDesktopScroll();

if (!guardianDisclaimerEl.classList.contains("hidden")) {
  requestAnimationFrame(() => closeGuardianDisclaimerBtn.focus());
}
