<a href="https://bhavishya-portfolio-indol.vercel.app"><img src="docs/portfolio.svg" width="100%" alt="Bhavishya Yadav • Interactive portfolio • HXTNco, The Oversize Hub and Jarvis"></a>

<p align="center">
  <strong><a href="https://bhavishya-portfolio-indol.vercel.app">Open the portfolio ↗</a></strong>
  &nbsp; · &nbsp; <a href="#how-it-works">How it works</a>
  &nbsp; · &nbsp; <a href="#run-locally">Run locally</a>
</p>

I built two clothing stores and a desktop assistant. For my portfolio, I wanted a way to walk through all three. Hit **Play motion** and a filmstrip curls across the screen. Pick a frame and the doors open into the project.

## Inside the portfolio

| Project | What I worked on |
| --- | --- |
| **[HXTNco](https://hxtn.shop)** · @hxtnco | Keeping size and quantity in a shared cart across product pages, then handing the order to Razorpay. |
| **The Oversize Hub** | Connecting the catalog and checkout to the inventory tools I use as a store owner. |
| **Jarvis** | A Python desktop assistant that takes spoken commands in English and replies in Hindi. |

## How it works

- **[The filmstrip](app.js)** — The renderer projects a helix onto a 2D canvas. It splits each poster into strips and draws them in depth order so the front frames pass over the back ones.
- **[The doors](doors.js)** — Click a project to step inside. Use **Open the next door** to move between rooms or **Esc** to return to the gallery.
- **[Sound](sound.js)** — Web Audio generates the cues in the browser. Sound effects and music have separate controls.
- **[Working with AI](ai.js)** — Choose a website, ad or voice assistant prompt to see how I turn a rough request into a usable brief.

## Run locally

```sh
git clone https://github.com/Prakulyadav/bhavishya-portfolio.git
cd bhavishya-portfolio
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). The site runs on HTML, CSS and JavaScript with no build step. Try your device’s reduced motion setting to see the alternate transitions.

---

If the filmstrip or door animation gave you an idea for your own portfolio, **[star this repo](https://github.com/Prakulyadav/bhavishya-portfolio)** to find it again.
