[![Build](https://github.com/TxbiG/MossJS/actions/workflows/build.yml/badge.svg)](https://github.com/TxbiG/MossJS/actions/workflows/build.yml)
# MossJS
MossJS is a browser/WebAssembly binding for [MossFramework](https://github.com/TxbiG/Moss).


## Live Demos & Benchmarks

Explore the interactive WebAssembly build configurations of the Moss Framework live in your browser:
| Environment | Purpose | Live Link |
| :--- | :--- | :--- |
| **Graphical Demos** | Interactive application feature examples. | [Examples](https://txbig.github.io/MossJS/examples/) |
| **Performance** | WebAssembly engine speed & execution benchmarks. | [Benchmarks](https://txbig.github.io/MossJS/performance/) |
> **Note:** These environments require a modern browser supporting WebAssembly multi-threading features (`COOP` and `COEP` security headers are handled natively by our GitHub Pages pipeline).


## Documentation

Comprehensive documentation is available in the [`docs/`](./docs) directory:

* Architecture overview
* Rendering system design
* Physics system design
* Audio pipeline (Using WebAudio)
* Input system
* Networking model
* Platform backend architecture
* XR support (WebXR)
* Performance guidelines

- [API cheatsheet](docs/API_Cheatsheet.md)

## Compiling
- CMake 3.20 or newer.
- Moss framework 0.1.0
- Emscripten 7.0.1
- JavaScript (ES2022+ / Node.js)
- C++ 17

## License
The project is distributed under the [MIT license](LICENSE).
