# Prueba Técnica: Sistema Automatizado de Feedback con IA

Este proyecto implementa una solución end-to-end para la recolección, clasificación automática de sentimientos y resumen de feedback de clientes mediante Gemini 3.5 Flash, integrado con Google Sheets y visualizado en un Dashboard interactivo en Looker Studio.

---

## 📌 Enlaces a los 5 Entregables

1. **Interfaz de Recolección de Feedback:**
   - 🔗 [Enlace al Google Form](https://docs.google.com/forms/d/e/1FAIpQLSdara_Wx9NQVlrtswK5pvPBzyZpR_3Okg4MIGa1i-kkTWiOaw/viewform?usp=sharing&ouid=112644022985090827004)

2. **Hoja de Cálculo de Feedback:**
   - 🔗 [Enlace a Google Sheets](https://docs.google.com/spreadsheets/d/15rZZA7X4W7ybAShlc0F0mv8Wy9dfKGogy5eYQRUVJIg/edit?usp=sharing) *(Permisos: Lectura)*

3. **Clasificación Automática con IA (Código):**
   - 📄 Ver código en el repositorio: [`main.js`](./main.js) *(Desplegado con la API de Gemini 3.5 Flash)*

4. **Dashboard en Looker Studio:**
   - 🔗 [Enlace al Dashboard de Looker Studio](https://datastudio.google.com/reporting/55f0b168-a0dc-46f1-9c26-5b2da2093120) *(Permisos: Público para lectura)*

5. **Documentación Técnica & Manual:**
   - 📁 [Descargar Documentación Técnica PDF](./Documentacion_Tecnica_Feedback_IA.pdf)

---

## 🛠️ Arquitectura de la Solución

1. **Captura:** El usuario responde el Google Form.
2. **Procesamiento en Tiempo Real:** El evento `On Form Submit` activa la función en Google Apps Script.
3. **Consumo de API Gemini:** Apps Script envía el texto a Gemini (`gemini-3.5-flash`) solicitando un esquema JSON estricto con el Sentimiento (Positivo, Neutro, Negativo) y un Resumen de máximo 10 palabras.
4. **Persistencia:** Los resultados procesados se escriben inmediatamente en la Hoja de Cálculo.
5. **Visualización:** Looker Studio se actualiza automáticamente mostrando métricas clave y filtros interactivos por Fecha, Producto y Sentimiento.