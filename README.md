[README.md](https://github.com/user-attachments/files/36137354/README.md)
# Differential Duel (Duelo Diferencial)

An online 2D fighting game designed to practice Ordinary Differential Equations (ODEs). Two players receive the exact same ODE and must solve it in 4 steps; the first one to finish lands a hit.

*Project for the Differential Equations course — Information Systems, Central University of Ecuador (Universidad Central del Ecuador).*

- **Play online:** [https://duelo-diferencial.netlify.app](https://duelo-diferencial.netlify.app)
- **Additional Resource / Demo:** [View on Google Drive](https://drive.google.com/file/d/1l_UOqyTPHt8uVtPFlgXgPNDIhCUVKJBq/view?usp=sharing)

---

## How to Play

- Both players are presented with the same equation, with answer choices shuffled in a different order.
- Each step allows only **one attempt**. A minor mistake locks controls for **1.5 s**, while a major mistake locks them for **2.5 s**.
- The first player to finish attacks. Attack strength depends on the number of mistakes made:
  - **0 mistakes** $\rightarrow$ Super Hit (*Integral Combo*, *Laplace Wave*, *Euler Tornado*)
  - **1 mistake** $\rightarrow$ Heavy Hit
  - **2 mistakes** $\rightarrow$ Light Hit
  - **3 or more mistakes** $\rightarrow$ The attack misses
- **Draw Condition:** If both players finish within **2 seconds** of each other $\rightarrow$ **DRAW!** Nobody takes damage.
- **Teacher Mode:** The teacher joins using the room code, uploads a photo of an ODE (or types it in), and AI (Gemini) automatically generates the 4 solving steps. In this mode, only the teacher's custom equations will appear.
- **Practice vs. CPU:** Solo mode for training against the computer.

---

## Project Structure

```text
index.html          ← Compiled game (deployed file). DO NOT edit manually.
build.py            ← Bundles all files from src/ into index.html
src/
  head.html         ← HTML and CSS (HUD, menus, ODE panel, teacher panel)
  config.js         ← Supabase configuration and Gemini models (no secret keys)
  shim-web.js       ← Networking: online rooms (Supabase Realtime) and image reading (Gemini)
  gen.js            ← Random equation generator (separable, linear, Bernoulli, exact, IVP)
  verify.js         ← Numerical solution verification (finite differences + expression parser)
  main.js           ← Game engine: fighters, animations, stage, networking, host logic
  prof.js           ← Teacher panel (image → AI-generated exercise)
  config.local.example.js ← Template for your local Gemini API key
```

---

## Contributing & Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/JONNYY0320/duelo-diferencial.git
   cd duelo-diferencial
   ```

2. **Create a new branch for your changes:**
   ```bash
   git checkout -b my-feature
   ```

3. **Edit the files inside `src/`** (never edit `index.html` directly).

4. **Build and test locally:**
   ```bash
   python build.py
   python -m http.server 8000
   ```

5. Open `http://localhost:8000` in your browser. To test online multiplayer locally, open two browser tabs: click **Create Room** in one, and **Join Room** with the generated code in the other.

6. **Push your branch and open a Pull Request on GitHub:**
   ```bash
   git add .
   git commit -m "Describe your changes"
   git push -u origin my-feature
   ```

> **Note:** Remember to run `python build.py` before every commit so `index.html` stays up to date.

---

## Gemini API Key (Teacher Photo Reader)

The Gemini API key is not included in the repository. To enable image-to-equation reading in your local setup:

1. Generate a free API key in [Google AI Studio](https://aistudio.google.com/).
2. Copy `src/config.local.example.js` to `src/config.local.js` and paste your API key.
3. Run `python build.py`.

`src/config.local.js` is listed in `.gitignore`, so it will never be pushed to GitHub. Without this key, the rest of the game works normally (online mode, CPU practice, and random equations); only the photo-reading feature is disabled.

---

## Deploying to Netlify

1. Make sure `src/config.local.js` contains your valid API key and run `python build.py`.
2. Drag and drop the resulting `index.html` into the `duelo-diferencial` project on Netlify (**Drop new files**) and click **Publish**.

> **Security Warning:** Never push an `index.html` compiled with your API key to GitHub. The repository's `index.html` must always be built without local keys.

---

## External Services (Free Tiers)

| Service | Purpose | Configuration Location |
| :--- | :--- | :--- |
| **Supabase Realtime** | Online rooms (real-time presence) | `src/config.js` $\rightarrow$ `supaUrl`, `supaKey` |
| **Google Gemini** | Reading photos of the teacher's equations | `src/config.local.js` $\rightarrow$ `geminiKey` (models in `src/config.js`) |

- Gemini's free tier allows roughly 20 requests/day with Flash and ~500 with Flash Lite. The game automatically switches models when a quota is exhausted.
- Supabase's publishable key is public by design. Online rooms strictly use the real-time presence feature without a database.

---

## Algorithms Used

- **Fisher–Yates Shuffle:** Randomizes the order of answer options for each step.
- **Finite Differences:** Numerically verifies that the proposed solution satisfies the ODE ($y' \approx f(x, y)$).
- **Recursive Descent Parser:** Evaluates mathematical expressions such as $x^2 \cdot e^{-3x}$.
- **Easing Interpolation:** Smoothly animates fighter poses and movements.
- **Host Authority:** The room host resolves hits and draws by comparing the completion timestamps measured by each player.
