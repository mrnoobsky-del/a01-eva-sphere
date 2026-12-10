# R-01 / Genkan Living — Digital Twin v0.1

## Open the interior

1. Open \`digital-twin/model.html\`.
2. Go to level L03 and select a residential module such as \`A01-L03-D01\` (Apartment 01).
3. Choose **«Жилой интерьер»** in the selected-object panel.
4. The R-01 companion scene opens as an overlay. Use the scene's **«Назад к A-01»** action or close control to return.

The D02 guest module can use the same pilot scene with a different module ID. This does not mean its guest-specific layout has been designed or approved.

## Controls

- Mouse drag / touch drag: orbit the model.
- **Разрез:** show or hide the conceptual envelope cutaway.
- **Инженерия:** show or hide schematic utility routes.
- Select an object in the scene or object list to view its purpose.

## Runtime and integration

The page uses the repository's vendored Three.js r185 and a relative import map; no external Three.js CDN is required. The A-01 model opens it in a companion iframe, following the existing detailed-interiors pattern.

This is not yet the same Three.js Scene Manager or a continuous NavMesh. The scene is conceptual and is not BIM/IFC. All coordinates are conceptual 3D units, not metres.

## QA state

- Embedded ES-module syntax checked with \`node --check\`.
- Duplicate HTML IDs checked.
- Local vendor paths confirmed in the repository.
- Browser/WebGL visual acceptance, desktop/mobile interaction and frame-time testing remain pending. No FPS value is claimed.