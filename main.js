const API_KEY = 'API_KEY_AQUI'; 

function clasificarYResumirFeedback() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  
  if (lastRow < 2) return; 

  // Columna C (3): Producto | Columna D (4): Comentario / Feedback
  const producto = sheet.getRange(lastRow, 3).getValue();
  const comentario = sheet.getRange(lastRow, 4).getValue();
  
  // Evitar procesar si ya tiene un valor válido
  const sentimientoExistente = sheet.getRange(lastRow, 5).getValue();
  if (sentimientoExistente !== "" && sentimientoExistente !== "Error API") return;

  const promptText = `Analiza el siguiente comentario sobre el producto "${producto}":
"${comentario}"

Responde ÚNICAMENTE con un objeto JSON válido con la siguiente estructura (sin formato Markdown):
{
  "sentimiento": "Positivo",
  "resumen": "Resumen en máximo 10 palabras"
}

Opciones permitidas para sentimiento: "Positivo", "Neutro" o "Negativo".`;

  // Endpoint de la API de Interactions
  const url = "https://generativelanguage.googleapis.com/v1beta/interactions";
  
  const payload = {
    "model": "gemini-3.5-flash",
    "input": promptText
  };

  const options = {
    "method": "post",
    "contentType": "application/json",
    "headers": {
      "x-goog-api-key": API_KEY
    },
    "payload": JSON.stringify(payload),
    "muteHttpExceptions": true
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const responseText = response.getContentText();
    const json = JSON.parse(responseText);
    
    if (json.error) {
      Logger.log("Error API: " + JSON.stringify(json.error));
      sheet.getRange(lastRow, 5).setValue("Error API");
      sheet.getRange(lastRow, 6).setValue(json.error.message || "Error");
      return;
    }

    // Extraer la salida en la estructura de la API de Interactions
    let outputText = "";
    if (json.steps) {
      for (const step of json.steps) {
        if (step.type === "model_output" && step.content) {
          for (const item of step.content) {
            if (item.type === "text") {
              outputText += item.text;
            }
          }
        }
      }
    }

    if (outputText) {
      // Limpiar markdown en caso de que devuelva ```json ... ```
      let rawText = outputText.trim().replace(/^```json\s*/i, '').replace(/\s*```$/i, '');
      const parsedData = JSON.parse(rawText);
      
      sheet.getRange(lastRow, 5).setValue(parsedData.sentimiento);
      sheet.getRange(lastRow, 6).setValue(parsedData.resumen);
    } else {
      Logger.log("Respuesta sin texto de salida: " + responseText);
    }
    
  } catch (error) {
    Logger.log("Error de ejecución: " + error.toString());
  }
}