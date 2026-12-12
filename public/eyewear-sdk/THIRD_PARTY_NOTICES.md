# SDK adapter dependencies and distribution boundary

- Three.js 0.160.1 — MIT, pinned to the independently copied camera baseline. Full MIT notice is included in dist/THREE-LICENSE.txt. Used for rendering and GLB loading. No animation/marketing libraries included.
- MediaPipe Face Mesh 0.4.1633559619 — package-declared Apache-2.0. Used for the existing local face tracker. Versioned JS/WASM/data files are copied from a fresh npm installation, with SHA-256 inventory in tracker/inventory.json. Self-host these assets; no runtime CDN fetch is required. See https://www.apache.org/licenses/LICENSE-2.0 for the license text. Model/graph asset distribution and all required notices still require the commercial release review; package metadata alone is not clearance.
- esbuild 0.25.12 — MIT, build tool only. Not required by the installed browser package. Node >=22.12 remains the workspace tool baseline.
- React/react-dom 18.3.1 — MIT, only in the separate integration example. The SDK has no React dependency.

The extracted pose/mount/temple controller implementation is recorded in docs/evidence/c4-completion/extraction.json in the development workspace. It contains consumer-side geometry code, not the Studio editor. Baseline mathematics is retained. Controller teardown was adapted to detach from its current parent after a staged scene swap and to suppress raw loader error logging. No product anchors, dimensions or fingerprints were transplanted.

No comparison or Prada asset is included in the SDK tarball. Internal example model files have unresolved commercial rights and must not be published or sold on the basis of these tests. This private alpha is not a declaration of commercial clearance.

The full Apache-2.0 text retrieved from https://www.apache.org/licenses/LICENSE-2.0.txt is included as APACHE-2.0.txt. Tracker JS/WASM/data match the independent reference artifact hashes. Additional controller lifecycle adaptation closes owned decoded ImageBitmaps. The legacy tracker requires dynamic JavaScript evaluation; this is an explicit host compatibility limitation, not a production CSP recommendation.
