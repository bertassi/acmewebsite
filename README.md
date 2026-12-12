# Acme Web Design

A fictional web design company's responsive website, built as a readable example and starting point for static websites. HTML provides the structure, CSS controls the presentation, and a small JavaScript file simulates form submissions. Comments explain the purpose of each layer.

The newsletter and quote forms validate their fields and display a simulated confirmation in the browser. They do not send or save data. All services and prices are fictional. With JavaScript disabled, the simulations are unavailable.

Project status: [control/STATUS.md](control/STATUS.md).

## Run locally

Open `src/index.html` in a browser. No dependencies or build step are required. Alternatively, with Python 3 installed, run this from the project root:

```sh
python -m http.server 8000 --directory src
```

Then visit <http://localhost:8000/>. Use the navigation to explore Home, About, and Services. Try the forms using sample information only.

## Structure

```text
src/
  index.html       Home page
  about.html       About page
  services.html    Services and quote form
  css/style.css    Shared styles and responsive layout
  js/demo.js       Local form simulations
  img/             Local images and icons
control/           Project status and history
```

## License

This project is licensed under the GNU General Public License v3.0. See [LICENSE](LICENSE).
