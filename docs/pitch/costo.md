# Costo por conversación (HU-21)

Calculado el 1 de diciembre de 2026. Los tokens se **midieron**; los precios son **referenciales** y hay que confirmarlos antes de ponerlos en la slide.

## Resultado

| Escenario | Costo por conversación | Por 1 000 estudiantes |
| --- | --- | --- |
| **Capa gratuita** (Gemini en Google AI Studio y Groq, lo que usa la demo) | **S/ 0** | **S/ 0**, dentro de los límites de uso gratuitos |
| Gemini 3.5 Flash Lite, de pago | ≈ S/ 0,022 (US$ 0,0062) | ≈ S/ 21,60 |
| Groq gpt-oss-120b, de pago (respaldo) | ≈ S/ 0,007 (US$ 0,0021) | ≈ S/ 7,36 |

En la slide: **"Con la capa gratuita, S/ 0. Si pagáramos el modelo, unos 2 céntimos por estudiante."**

## Supuestos

1. **Una conversación:** 5 turnos del Momento 1 (charla hasta el perfil) y 3 preguntas en Dudas. El saludo, la recomendación, la explicación y el resumen para papás no gastan tokens: los resuelve el motor sin IA.
2. **Tokens medidos** el 1/12/2026 con el prompt real (`prompts/conversacion.ts` y `prompts/dudas.ts`) y P01 con `gemini-3.5-flash-lite`:

   | Llamada | Entrada | Salida |
   | --- | --- | --- |
   | Charla, 5 turnos | 977 · 1 012 · 1 046 · 1 061 · 1 088 | 188 · 248 · 257 · 250 · 236 |
   | Dudas, 3 preguntas | 949 · 952 · 951 | 111 · 95 · 138 |
   | **Total** | **8 036** | **1 523** |

3. **Precios de pago (referenciales, por millón de tokens):**
   - Gemini 3.5 Flash Lite: US$ 0,30 de entrada y US$ 2,50 de salida. Lo publican agregadores de precios; confirmar en [ai.google.dev/pricing](https://ai.google.dev/pricing). Fuentes: [pricepertoken.com](https://pricepertoken.com/pricing-page/model/google-gemini-3.5-flash-lite), [aicostcheck.com](https://aicostcheck.com/model/gemini-3-5-flash-lite).
   - Groq gpt-oss-120b: US$ 0,15 de entrada y US$ 0,60 de salida. El anuncio de lanzamiento decía US$ 0,75 de salida; confirmar en [console.groq.com/pricing](https://console.groq.com/pricing). Fuentes: [computeprices.com](https://computeprices.com/providers/groq/models/gpt-oss-120b), [Groq](https://groq.com/blog/day-zero-support-for-openai-open-models).
4. **Tipo de cambio:** S/ 3,473 por dólar (venta, referencia SUNAT del 1/12/2026, [El Comercio](https://elcomercio.pe/economia/mercados/precio-del-dolar-en-peru-2026-a-cuanto-esta-el-dolar-este-martes-1-de-diciembre-tipo-de-cambio-segun-el-bcrp-tasa-cotizacion-compra-y-venta-segun-bcrp-dolares-a-soles-sbs-ocona-lbposting-noticia/)).
5. **Fórmula:** (8 036 × precio de entrada + 1 523 × precio de salida) ÷ 1 000 000 × 3,473.
6. **Sin hosting:** Vercel en su plan gratuito no suma costo para la demo. No hay base de datos, porque no guardamos datos (D-004).

Una charla más larga (hasta 10 turnos) puede costar hasta el doble. Sigue por debajo de S/ 0,05 con Gemini de pago.
