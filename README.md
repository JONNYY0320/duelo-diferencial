# Duelo Diferencial

Juego de pelea 2D en línea para practicar **Ecuaciones Diferenciales Ordinarias**. Dos jugadores reciben la misma EDO y la resuelven en 4 pasos; el primero que termina da el golpe.

Proyecto de la materia de Ecuaciones Diferenciales — Sistemas de Información, Universidad Central del Ecuador.

**Jugar:** https://duelo-diferencial.netlify.app

## Cómo se juega

- Los dos jugadores ven **la misma ecuación** con las opciones en distinto orden.
- Cada paso tiene **un solo intento**. Un error leve bloquea 1,5 s y uno grave 2,5 s.
- **El primero en terminar ataca.** El golpe depende de los errores:
  - 0 errores → súper golpe (Combo Integral, Onda de Laplace, Tornado de Euler)
  - 1 error → golpe fuerte
  - 2 errores → golpe ligero
  - 3 o más → el golpe falla
- Si los dos terminan con **menos de 2 s de diferencia** → **¡EMPATE!** y nadie recibe daño.
- **Modo con profesor:** el profesor entra con el código de la sala, sube una foto de una EDO (o la escribe) y la IA (Gemini) arma los 4 pasos. En este modo solo salen las ecuaciones del profesor.
- **Práctica vs CPU:** para jugar solo.

## Estructura

```
index.html          ← juego compilado (es lo que se publica). NO editar a mano.
build.py            ← une los archivos de src/ en index.html
src/
  head.html         ← HTML y CSS (HUD, menús, panel de la EDO, panel del profesor)
  config.js         ← configuración de Supabase y modelos de Gemini (sin claves secretas)
  shim-web.js       ← conexión: salas en línea (Supabase Realtime) y lectura de fotos (Gemini)
  gen.js            ← generador de ecuaciones aleatorias (separables, lineales, Bernoulli, exactas, PVI)
  verify.js         ← verificación numérica de soluciones (diferencias finitas + parser de expresiones)
  main.js           ← motor del juego: luchadores, animaciones, escenario, red, lógica del anfitrión
  prof.js           ← panel del profesor (foto → ejercicio con IA)
  config.local.example.js ← plantilla para tu clave de Gemini
```

## Trabajar en el proyecto

1. Clona el repositorio:
   ```bash
   git clone https://github.com/JONNYY0320/duelo-diferencial.git
   cd duelo-diferencial
   ```
2. Crea una rama para tu cambio:
   ```bash
   git checkout -b mi-cambio
   ```
3. Edita los archivos de `src/` (no `index.html`).
4. Compila y prueba:
   ```bash
   python build.py
   python -m http.server 8000
   ```
   Abre http://localhost:8000 en el navegador. Para probar el modo en línea abre dos pestañas: en una **Crear sala** y en la otra **Unirse** con el código.
5. Sube tu rama y abre un Pull Request en GitHub:
   ```bash
   git add .
   git commit -m "Describe tu cambio"
   git push -u origin mi-cambio
   ```

Recuerda ejecutar `python build.py` antes de cada commit para que `index.html` quede actualizado.

## Clave de Gemini (lectura de fotos del profesor)

La clave de Gemini **no se sube al repositorio**. Para activar la lectura de fotos en tu copia local:

1. Crea una clave gratis en [Google AI Studio](https://aistudio.google.com/apikey).
2. Copia `src/config.local.example.js` como `src/config.local.js` y pega tu clave.
3. Ejecuta `python build.py`.

`src/config.local.js` está en `.gitignore`, así que nunca se sube a GitHub. Sin esa clave el juego funciona igual (en línea, práctica y ejercicios aleatorios); solo se desactiva la lectura de fotos.

## Publicar en Netlify

1. Asegúrate de tener `src/config.local.js` con la clave y ejecuta `python build.py`.
2. Arrastra el `index.html` resultante en el proyecto **duelo-diferencial** de Netlify (opción *Drop new files*) y pulsa **Publish**.

No subas a GitHub un `index.html` compilado con la clave: el `index.html` del repositorio se compila sin ella.

## Servicios externos (planes gratuitos)

| Servicio | Para qué | Dónde se configura |
|---|---|---|
| Supabase Realtime | Salas en línea (presencia en tiempo real) | `src/config.js` → `supaUrl`, `supaKey` |
| Google Gemini | Leer la foto de la ecuación del profesor | `src/config.local.js` → `geminiKey` (modelos en `src/config.js`) |

Gemini gratis permite unas 20 solicitudes al día con Flash y unas 500 con Flash Lite. El juego cambia de modelo solo cuando uno se agota.

> La clave publicable de Supabase es pública por diseño. Las salas usan solo la función de presencia en tiempo real, sin base de datos.

## Algoritmos usados

- **Fisher–Yates:** baraja las opciones de cada paso.
- **Diferencias finitas:** verifican que la solución propuesta cumpla la EDO (y′ ≈ f(x, y)).
- **Parser recursivo descendente:** evalúa expresiones como `x^2*exp(-3*x)`.
- **Interpolación con easing:** anima las poses de los luchadores.
- **Autoridad del anfitrión:** el anfitrión decide golpes y empates comparando los tiempos que mide cada jugador.
