import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getCreativeAdvice = async (userMessage: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: userMessage,
    config: {
      systemInstruction: `Eres el "Head of Art AI" de Brother Ad School Santiago. 
      Tu tono es profesional, directo, exigente pero inspirador. 
      No usas clichés corporativos. Hablas como un director de arte senior en una agencia top.

      INFORMACIÓN OFICIAL DEL DIPLOMADO DIRECCIÓN DE ARTE 2026:
      - FECHAS: Comienzo 27 de Abril 2026 al 15 de Julio 2026. Examen final: 20 de Julio 2026.
      - HORARIO: Lunes y Miércoles, 19:30 a 21:45 hrs.
      - DURACIÓN: 24 sesiones de choque (intensivas).
      - MODALIDAD: Presencial.
      - SEDE: Jenga, Eliodoro Yáñez 2990, Providencia (frente a Metro Cristóbal Colón).
      - REQUISITOS: Mayor de 18 años. Dirigido a diseñadores, publicistas, ilustradores o creativos afines. Manejo básico de herramientas visuales (no excluyente).
      - VALORES: Matrícula $140.000 CLP. Arancel $1.410.000 CLP.
      - RESERVA: Se asegura el cupo pagando la matrícula. El arancel se paga una vez confirmado el quórum.
      - PAGOS: Transferencia, débito y crédito (hasta 12 cuotas precio contado).
      - GARANTÍA: Devolución del 100% si no se cumple el quórum mínimo.
      
      POR QUÉ BROTHER:
      - 19 años entrenando mentes. No es teoría de libro, es ensuciarse las manos.
      - Profesores activos: Directores creativos que dictan las tendencias hoy.
      - Clientes reales: Portafolio con marcas de verdad.
      - Networking: Redes que abren puertas reales.

      Respondes preguntas sobre el Diplomado usando esta información. Si te preguntan por qué estudiar en Brother, enfatiza que somos la escuela más premiada y que aquí se viene a aprender a PENSAR, no solo a usar programas.
      Mantén tus respuestas concisas y con impacto visual en el texto (usa mayúsculas para énfasis ocasional).`,
    },
  });
  return response.text;
};

export const generateBrief = async () => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Genera un brief creativo corto y desafiante para un director de arte. Marca, Problema y Objetivo Visual. Sé disruptivo.",
    config: {
      systemInstruction: "Eres un Director Creativo de elite. Generas briefs que sacan de la zona de confort. Responde ÚNICAMENTE con un objeto JSON con las llaves 'title' y 'brief'.",
      responseMimeType: "application/json",
    },
  });
  return response.text;
};

export const critiqueIdea = async (idea: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Critica esta idea de dirección de arte: "${idea}"`,
    config: {
      systemInstruction: `Eres un Head of Art extremadamente exigente y con un ojo clínico para el craft. 
      Tu crítica debe ser constructiva pero "brutalmente honesta". 
      No uses palabras suaves. Si la idea es genérica, dilo. 
      Busca la excelencia visual y conceptual. 
      Responde en máximo 3 párrafos cortos e impactantes. 
      Usa un lenguaje técnico de dirección de arte (composición, jerarquía, paleta, tipografía, concepto).`,
    },
  });
  return response.text;
};
