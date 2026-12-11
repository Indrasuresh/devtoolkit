# DevToolkit

A free, browser-based collection of small utilities for developers. Built with React, TypeScript and Vite.

## Features

- **JSON Formatter** – parse, validate and pretty-print JSON.
- **JSON Minifier** – remove unnecessary whitespace from JSON.
- **Base64 Converter** – encode and decode text.
- **URL Encoder** – encode and decode URL components.
- **UUID Generator** – generate UUID v4 values.
- **Text Diff** – compare two text blocks line by line.

All processing happens in the browser. The app does not send input text to a server.

## Getting started

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Contributing

Issues and pull requests are welcome. For larger changes, open an issue first to discuss the proposal.

1. Fork the repository.
2. Create a feature branch.
3. Make your change and test it with `npm run build`.
4. Open a pull request with a clear description.

## Roadmap

- Add automated tests.
- Add accessible keyboard navigation.
- Improve diff highlighting.
- Add more developer utilities based on community requests.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
