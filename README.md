# Edith's Calculus Quest

Juego pixel para aprender cálculo con la tutora Edith: 4 mundos (Límites y continuidad, Derivadas, Integrales y Matemáticas Aplicadas I — cálculo vectorial, EDO, Laplace y estabilidad, según la unidad I5818 de CUCEI), 120 ejercicios con pistas y soluciones, 60 clases ilustradas sin conexión (27 de MAPIQ: funciones de varias variables, derivadas parciales, gradiente, divergencia, rotacional, EDO, Laplace y estabilidad, cada una con ilustración, ejemplo, error típico y mini reto), modos práctica/desafío/repaso/examen, y Edith con Gemini para chat, clases y problemas adaptativos.

```
web/      Frontend estático  → Vercel
server/   API de Gemini      → Render (la clave vive aquí, nunca en el navegador)
```

## 1. Servidor en Render
1. Sube todo el proyecto a un repo de GitHub.
2. Render → New → Web Service → ese repo. **Root Directory:** `server` · **Build:** `npm install` · **Start:** `npm start`.
3. Variables de entorno:
   - `GEMINI_API_KEY` = tu clave (puedes reutilizar la de tu otra app)
   - `GEMINI_MODEL` = `gemini-3.5-flash-lite`
   - `ALLOWED_ORIGINS` = la URL de Vercel, sin diagonal final (ej. `https://calculus-quest.vercel.app`). Acepta varias separadas por coma.
4. Verifica: `https://TU-SERVICIO.onrender.com/api/health` debe responder `"key":true`.

## 2. Frontend en Vercel
1. Edita `web/config.js` y pon la URL de Render en lugar de `https://TU-SERVICIO.onrender.com`.
2. Vercel → Add New → Project → mismo repo. **Root Directory:** `web` · Framework: *Other* · sin build command.
3. Copia la URL que te da Vercel a `ALLOWED_ORIGINS` en Render (si cambió) y redespliega.

## Local
```
cd server && npm install && GEMINI_API_KEY=tu_clave npm start     # :3000
cd web && npx serve .                                              # o python3 -m http.server 8080
```
En localhost, `config.js` apunta solo a `http://localhost:3000`.

## Notas
- Render gratis duerme tras ~15 min sin uso: la primera petición de IA puede tardar ~1 min.
- El servidor limita a 20 peticiones/min por IP y solo acepta orígenes de `ALLOWED_ORIGINS` (más localhost).
- El progreso del alumno sigue guardándose en el navegador (localStorage); la IA no guarda nada.
