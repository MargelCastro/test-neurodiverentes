# Guía para agregar nuevas páginas y tests

## Plataforma Test Neurodivergentes Online

**Versión:** 1.0
**Propósito:** servir como checklist operativo para agregar nuevas páginas y cuestionarios sin romper la navegación, el SEO, Analytics 4, el seguimiento del embudo ni los reportes semanales.

> **Regla principal:** cada nuevo test debe utilizar el mismo sistema de medición y la misma estructura de eventos. El nuevo test se identifica mediante un `test_slug` único; no se deben crear nombres de eventos diferentes para cada cuestionario.

## 1. Antes de comenzar

Antes de crear archivos, define el alcance del nuevo contenido. Especifica si se trata de una página informativa, una página de acceso, un cuestionario, una página de resultados o un flujo de checkout.

También define los siguientes datos:

| Dato | Ejemplo | Regla |
|---|---|---|
| Nombre visible | Test de autismo para adultos | Debe ser claro y no presentar el test como diagnóstico médico. |
| `test_slug` | `autismo-adultos` | Debe ser único, estable y escrito en minúsculas con guiones. |
| `test_type` | `autismo` | Identifica la familia del cuestionario. |
| `audience` | `adultos` | Usa valores consistentes como `adultos`, `ninos` o `adolescentes`. |
| Ruta principal | `/TDA/Examenes/nuevo-test.html` | Usa una URL descriptiva y permanente. |
| Número de preguntas | 20 | Debe coincidir con la lógica real del cuestionario. |
| Precio del informe | `1` | El resultado general es gratuito; el resultado completo imprimible es de pago. |

El contenido debe presentarse como una **orientación o cribado**, no como diagnóstico. El resultado debe recomendar acudir a un profesional de salud mental cuando corresponda.

## 2. Crear la estructura de archivos

Para una nueva familia de tests, crea una carpeta propia. Mantén separados el HTML, la lógica JavaScript y los recursos específicos.

```text
/docs/
  /NUEVA-FAMILIA/
    /Examenes/
      nuevo-test.html
      nuevo-test.js
      nuevo-test-resultados.js
```

Si el test usa componentes compartidos, reutiliza los archivos existentes en lugar de duplicarlos:

```text
/docs/JS/shared/analytics.js
/docs/JS/shared/quiz-analytics.js
/docs/JS/shared/paid-report.js
/docs/styles/sistema-visual.css
/docs/styles/paleta-neurodiverentes.css
```

La página no debe crear una segunda versión de Analytics ni cargar el mismo script varias veces.

## 3. Preparar el HTML de la página

Cada página nueva debe incluir idioma, metadatos SEO, hojas de estilo compartidas y los scripts necesarios.

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Test de autismo para adultos | Orientación gratuita</title>
    <meta
      name="description"
      content="Realiza un cuestionario orientativo gratuito sobre rasgos relacionados con el autismo en adultos."
    >

    <link rel="stylesheet" href="/styles/sistema-visual.css">
    <link rel="stylesheet" href="/styles/paleta-neurodiverentes.css">
  </head>
  <body>
    <!-- contenido de la página -->

    <script src="/JS/shared/analytics.js"></script>
    <script src="/JS/shared/quiz-analytics.js"></script>
    <script src="/JS/shared/paid-report.js"></script>
    <script src="./nuevo-test.js"></script>
  </body>
</html>
```

La barra de navegación debe conservar la identidad visual compartida y el fondo blanco aprobado. No sustituyas el encabezado por un diseño aislado sin actualizar primero el sistema visual común.

## 4. Completar la información SEO

Cada página debe tener un título, una descripción y una estructura de encabezados propios. No copies literalmente los metadatos de otro test.

| Elemento | Requisito |
|---|---|
| `lang` | Usa `es`. |
| `<title>` | Incluye el tema, la audiencia y el carácter orientativo. |
| `meta description` | Resume la utilidad de la página sin prometer diagnóstico. |
| `<h1>` | Debe existir un único encabezado principal. |
| `<h2>` | Organiza instrucciones, privacidad, resultados y preguntas frecuentes. |
| Enlaces internos | Incluye enlaces hacia inicio, acceso a tests y otros contenidos relevantes. |
| Canonical | Añádelo cuando existan rutas duplicadas o parámetros. |
| Sitemap | Agrega la URL pública cuando la página esté lista para indexarse. |

Ejemplo de texto responsable:

> Este cuestionario es una herramienta de orientación y no sustituye una evaluación clínica realizada por un profesional de salud mental.

## 5. Inicializar la medición del nuevo test

En el archivo JavaScript del cuestionario, crea un contexto único para el test.

```javascript
const quizAnalytics = window.NeuroAnalytics.createQuizTracker({
  testSlug: "autismo-adultos",
  testType: "autismo",
  audience: "adultos"
});
```

El valor de `testSlug` debe coincidir en todos los eventos del mismo recorrido. No lo cambies después de publicar el test, porque los reportes históricos quedarían divididos.

Si la implementación actual expone una función con otro nombre, conserva la función existente y utiliza el mismo conjunto de parámetros. No agregues una segunda capa paralela de medición.

## 6. Registrar las etapas del cuestionario

El cuestionario debe registrar el recorrido completo. Utiliza los eventos estándar de la plataforma.

| Momento | Evento recomendado | Parámetros mínimos |
|---|---|---|
| Se muestra la introducción | `view_test_intro` | `test_slug`, `test_type`, `audience` |
| La persona comienza | `begin_questionnaire` | `test_slug`, `test_type`, `audience` |
| Avanza en el cuestionario | `questionnaire_progress` | `test_slug`, `question_number`, `progress_percent` |
| Completa todas las preguntas | `complete_questionnaire` | `test_slug`, `question_count` |
| Ve el resultado gratuito | `view_free_result` | `test_slug`, `test_type`, `audience` |
| Ve la oferta del PDF | `view_paid_report_offer` | `test_slug`, `report_type`, `price_usd` |
| Hace clic hacia el checkout | `paid_report_checkout_click` | `test_slug`, `report_type`, `price_usd` |
| Pago confirmado | `purchase` | `transaction_id`, `item_id`, `value`, `currency` |

Ejemplo de inicio:

```javascript
quizAnalytics.track("begin_questionnaire", {
  test_slug: "autismo-adultos",
  test_type: "autismo",
  audience: "adultos"
});
```

Ejemplo de progreso:

```javascript
quizAnalytics.track("questionnaire_progress", {
  test_slug: "autismo-adultos",
  question_number: currentQuestion + 1,
  progress_percent: Math.round(((currentQuestion + 1) / totalQuestions) * 100)
});
```

Registra el progreso en hitos razonables. No es necesario enviar un evento por cada cambio visual si eso produce ruido en los informes.

## 7. Implementar el resultado gratuito

Cuando la persona complete el test, muestra el resultado general sin exigir pago. El resultado debe incluir:

1. Una explicación clara de que es orientativo.
2. Una recomendación para consultar a un profesional cuando sea necesario.
3. Una explicación de qué contiene el informe detallado.
4. El precio visible de **1 USD**.
5. El botón para continuar al checkout.

Registra la visualización del resultado una sola vez:

```javascript
quizAnalytics.trackOnce("view_free_result", {
  test_slug: "autismo-adultos",
  test_type: "autismo",
  audience: "adultos"
});
```

No envíes a Analytics las respuestas, la puntuación, la interpretación clínica ni ninguna combinación de datos que permita inferir información sensible de una persona.

## 8. Instrumentar el botón del informe PDF

El botón del resultado completo imprimible debe registrar la intención de compra antes de redirigir al checkout.

```html
<button id="btn-informe-completo" type="button">
  Preparar resultado completo imprimible — 1 USD
</button>
```

```javascript
const reportButton = document.querySelector("#btn-informe-completo");

reportButton?.addEventListener("click", () => {
  quizAnalytics.track("paid_report_checkout_click", {
    test_slug: "autismo-adultos",
    report_type: "resultado_completo_imprimible",
    price_usd: 1,
    currency: "USD"
  });

  window.location.href = "/checkout.html?test=autismo-adultos";
});
```

El evento `paid_report_checkout_click` representa una intención. No debe llamarse `purchase`.

Usa `purchase` únicamente después de confirmar realmente el pago mediante el sistema de pagos. Nunca registres una compra simplemente porque alguien abrió el checkout o hizo clic en PayPal.

## 9. No enviar datos sensibles

La plataforma debe medir el comportamiento general, no el contenido clínico del cuestionario.

No envíes a GA4:

- Respuestas individuales.
- Puntuaciones.
- Diagnósticos o posibles diagnósticos.
- Nombres completos.
- Correos electrónicos.
- Teléfonos.
- Datos de salud mental.
- Texto libre escrito por la persona.
- Identificadores que permitan reconocer a un participante.

Sí puedes enviar datos técnicos y de recorrido, como el tipo de test, la audiencia, la página, la etapa del embudo y el identificador público del test.

## 10. Agregar el test al acceso y la navegación

Actualiza la página de acceso a tests y cualquier catálogo interno o menú que corresponda.

El enlace debe:

- Usar la ruta final y permanente.
- Tener un texto descriptivo.
- Abrirse correctamente en móvil y escritorio.
- Mantener la navegación de regreso a la página principal.
- Mostrar si el test es para adultos, niños o adolescentes.
- Indicar que el resultado general es gratuito.
- Explicar que el resultado completo imprimible tiene un costo de 1 USD.

No agregues enlaces rotos o tarjetas que todavía no tengan un cuestionario funcional.

## 11. Verificar Analytics en tiempo real

Después de implementar el test, abre la propiedad de GA4 y utiliza **Informes > Tiempo real**.

Completa una prueba controlada siguiendo este recorrido:

| Paso de prueba | Verificación |
|---|---|
| Abrir la introducción | Aparece `page_view` y, si corresponde, `view_test_intro`. |
| Comenzar | Aparece `begin_questionnaire`. |
| Responder preguntas | Aparece `questionnaire_progress`. |
| Finalizar | Aparece `complete_questionnaire`. |
| Ver el resultado | Aparece `view_free_result`. |
| Ver la oferta PDF | Aparece `view_paid_report_offer`. |
| Pulsar el botón de pago | Aparece `paid_report_checkout_click`. |
| No completar el pago | No debe aparecer `purchase`. |

Comprueba también que el parámetro `test_slug` tenga el valor correcto y que no se estén enviando respuestas o puntuaciones.

## 12. Verificar el reporte semanal

No es necesario crear un reporte nuevo para cada test. Los reportes semanales existentes deben recibir automáticamente los nuevos datos si se mantienen los eventos y parámetros estándar.

Revisa lo siguiente:

- El nuevo test aparece en **Páginas y pantallas**.
- El nuevo `test_slug` aparece dentro del análisis de eventos.
- El evento de inicio aumenta cuando se comienza el test.
- El evento de finalización aumenta cuando se completa.
- El clic del PDF se distingue del pago confirmado.
- El nombre de la página y la ruta son correctos.

Si un nuevo test necesita una dimensión o comparación especial, documenta el cambio antes de modificar la configuración de GA4.

## 13. Probar el funcionamiento técnico

Antes de publicar, ejecuta una revisión funcional completa:

```bash
node --check docs/JS/shared/analytics.js
node --check docs/JS/shared/quiz-analytics.js
node --check docs/JS/shared/paid-report.js
node --check docs/NUEVA-FAMILIA/Examenes/nuevo-test.js
```

También revisa manualmente:

- Inicio del cuestionario.
- Botón siguiente.
- Botón anterior, si existe.
- Barra de progreso.
- Validación de preguntas obligatorias.
- Resultado final.
- Botón del informe PDF.
- Navegación de regreso.
- Diseño responsive.
- Accesibilidad mediante teclado.
- Mensajes de error.

## 14. Checklist final de publicación

### Identidad y estructura

- [ ] El `test_slug` es único y estable.
- [ ] La carpeta y los nombres de archivo son coherentes.
- [ ] Se reutilizan los estilos compartidos.
- [ ] La barra de navegación conserva el fondo blanco.
- [ ] Existen enlaces de regreso y rutas sin callejones de navegación.

### SEO

- [ ] La página tiene `<html lang="es">`.
- [ ] Tiene un `<title>` único.
- [ ] Tiene una descripción SEO propia.
- [ ] Tiene un solo `<h1>`.
- [ ] Usa encabezados secundarios ordenados.
- [ ] Está agregada al sitemap si debe indexarse.
- [ ] No promete diagnóstico ni resultados médicos.

### Analytics

- [ ] Se carga `analytics.js` una sola vez.
- [ ] Se carga `quiz-analytics.js` cuando es un cuestionario.
- [ ] Se utiliza el ID de GA4 existente.
- [ ] Se registra `begin_questionnaire`.
- [ ] Se registra `complete_questionnaire`.
- [ ] Se registra `view_free_result`.
- [ ] Se registra `view_paid_report_offer`.
- [ ] Se registra `paid_report_checkout_click`.
- [ ] `purchase` solo se envía después de confirmar el pago.
- [ ] No se envían datos clínicos ni personales.

### Calidad

- [ ] El test funciona en escritorio.
- [ ] El test funciona en móvil.
- [ ] Se puede completar con teclado.
- [ ] Los eventos aparecen en Tiempo real.
- [ ] El nuevo test aparece en los reportes semanales.
- [ ] No hay errores en la consola del navegador.
- [ ] Se probó el recorrido completo sin realizar una compra real.

## 15. Plantilla rápida para iniciar un nuevo test

Copia esta plantilla y complétala antes de comenzar:

```text
Nombre del test:
Tema:
Audiencia:
test_slug:
test_type:
Ruta HTML:
Ruta JavaScript:
Número de preguntas:
Precio del resultado completo imprimible: 1 USD
Página de resultado:
Ruta de checkout:
Descripción SEO:
Fecha de publicación:
Responsable de revisión:
```

## 16. Cuándo modificar Analytics

No modifiques la propiedad, la etiqueta base ni los reportes semanales por cada nuevo test. La configuración debe cambiarse únicamente cuando se agregue una nueva etapa del negocio, una nueva fuente de conversión o una necesidad de análisis que no pueda resolverse mediante `test_slug`, `test_type` o `audience`.

Si se necesita un evento nuevo, documenta su nombre, finalidad, parámetros y punto exacto de activación antes de incorporarlo al código. Después, valida que no duplique eventos existentes.

## Referencias

[1]: https://developers.google.com/analytics/devguides/collection/ga4/events "Google Analytics 4: eventos recomendados y personalizados"

[2]: https://support.google.com/analytics/answer/9216061 "Google Analytics: medir eventos en sitios web"

[3]: https://search.google.com/search-console/about "Google Search Console"
