# Fragua Entrenamiento — demo de gimnasio

Demo de [Soporte Cyclops](https://www.soportecyclops.com.ar). Negocio ficticio. Vite + three.js + GSAP (ScrollTrigger, SplitText, DrawSVG) + Lenis.

- **Barra olímpica 3D** con shaders y bloom: los discos se cargan con el scroll (20 → 140 kg) mientras se cuenta cómo se entrena.
- **Armá tu barra**: nivel + objetivo + días por semana → barra cargada, plan recomendado y semana de prueba ya armada.
- **Reserva en cinco pasos** con elección de entrenador (o "sin preferencia"), horarios de grupo y disponibilidad de ejemplo.
- Mapa de Google, cursor propio, degradación sin JS / sin WebGL / con movimiento reducido.

## Uso

```
npm install
npm run dev      # desarrollo
npm run build    # genera dist/ (rutas relativas: sirve en cualquier subcarpeta)
```

El motor común de las demos está en `src/motor/`; lo propio de este negocio, en `src/config.js`, `src/scene.js` y `src/extra.js`.
La disponibilidad de turnos es de ejemplo: en una web real se conecta con la agenda.
