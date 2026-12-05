# Marfalk site and demos

The website of Marfalk, a small digital studio, plus a set of demo projects built to show the kind of work it offers (chatbots, small business sites, ordering flows, data tools, simple APIs). The pages are in Arabic, with English in some demos.

**These are portfolio demos, not client work.** All companies, products, prices, orders and customers shown in them are invented sample data. Much of the code was written with AI assistance.

Live site: https://mo7am2d-1.github.io/marfalk-site/

## Demos

| Demo | What it is | Live | Code |
| --- | --- | --- | --- |
| AI Crew | Page presenting a team of AI "employees" for a business | [open](https://mo7am2d-1.github.io/marfalk-site/ai-workforce/) | `ai-workforce/` |
| Support assistant | Arabic/English support chatbot that matches questions to an editable knowledge base and looks up demo orders | [open](https://mo7am2d-1.github.io/marfalk-site/samples/chatbot/) | `samples/chatbot/` |
| Cafe landing page | Bilingual cafe page with filterable menu, cart and order validation | [open](https://mo7am2d-1.github.io/marfalk-site/samples/cafe/) | `samples/cafe/` |
| Packaging business site | Multi-page catalog site with a request list and a quote form | [open](https://mo7am2d-1.github.io/marfalk-site/samples/business/) | `samples/business/` |
| Delivery quote app | Multi-stop route builder with an itemized price quote | [open](https://mo7am2d-1.github.io/marfalk-site/samples/delivery-calculator/) | `samples/delivery-calculator/` |
| Data cleaning studio | Browser tool for cleaning messy data | [open](https://mo7am2d-1.github.io/marfalk-site/samples/data-cleaning/) | `samples/data-cleaning/` |
| Tasks API console | Interactive API console and task board | [open](https://mo7am2d-1.github.io/marfalk-site/samples/tasks-api/) | `samples/tasks-api/` |
| Direct ordering | Direct-order page for a small shop | [open](https://mo7am2d-1.github.io/marfalk-site/samples/direct-orders/index.html) | `samples/direct-orders/` |

The repo also holds a small 3D game demo (`game/`), a pricing/launch page (`launch/`) and an AI sales employee demo (`samples/ai-employee/`).

## Stack

- Front end: plain HTML, CSS and JavaScript, no build step. Three.js is bundled for the game.
- Optional back ends for some demos: Python (standard library servers, and small Flask APIs in `samples/delivery-calculator/` and `samples/backend/`).
- Data lives in the browser or in memory only. There is no database.

## Run locally

The front end is static files. From the repo root:

```bash
python -m http.server 8000
```

Then open http://localhost:8000. For a demo's Python back end, open its folder and read its README (for example `samples/delivery-calculator/` or `samples/backend/`).
