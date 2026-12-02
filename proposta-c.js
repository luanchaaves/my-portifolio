/**
 * PROPOSTA C — CREATIVE ENGINEERING JAVASCRIPT
 * Dynamic orbit positioning, interactive SVG connecting cables, node inspector
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const stage = document.getElementById('orbit-stage');
  const centralNode = document.getElementById('central-node');
  const orbitNodes = document.querySelectorAll('.orbit-node');
  const svg = document.getElementById('orbit-svg');
  const tooltipVal = document.getElementById('tt-value');

  if (!stage || !centralNode || !svg) return;

  function updateOrbit() {
    const stageRect = stage.getBoundingClientRect();
    const centerX = stageRect.width / 2;
    const centerY = stageRect.height / 2;
    const radiusX = Math.min(centerX - 40, 210);
    const radiusY = Math.min(centerY - 40, 190);

    let svgLines = '';

    orbitNodes.forEach((node, index) => {
      const angleDeg = (index / orbitNodes.length) * 360 - 90;
      const angleRad = (angleDeg * Math.PI) / 180;

      const nodeX = centerX + radiusX * Math.cos(angleRad);
      const nodeY = centerY + radiusY * Math.sin(angleRad);

      node.style.left = `${nodeX - 36}px`;
      node.style.top = `${nodeY - 36}px`;

      // Curved Bezier SVG cable connecting node to central core
      const controlX = centerX + (nodeX - centerX) * 0.4;
      const controlY = centerY + (nodeY - centerY) * 0.4 + 20;

      svgLines += `
        <path d="M ${centerX} ${centerY} Q ${controlX} ${controlY} ${nodeX} ${nodeY}" 
              stroke="rgba(129, 140, 248, 0.25)" 
              stroke-width="1.5" 
              fill="none" 
              stroke-dasharray="4,4" 
              id="cable-${index}" />
      `;
    });

    svg.innerHTML = svgLines;
  }

  updateOrbit();
  window.addEventListener('resize', updateOrbit);

  // Orbit Nodes Hover Events
  orbitNodes.forEach((node, idx) => {
    node.addEventListener('mouseenter', () => {
      const techName = node.getAttribute('data-tech');
      if (tooltipVal) tooltipVal.textContent = techName;

      const path = document.getElementById(`cable-${idx}`);
      if (path) {
        path.setAttribute('stroke', '#38bdf8');
        path.setAttribute('stroke-width', '2.5');
        path.removeAttribute('stroke-dasharray');
      }
    });

    node.addEventListener('mouseleave', () => {
      if (tooltipVal) tooltipVal.textContent = 'Passe o cursor sobre os nós da órbita para inspecionar';
      const path = document.getElementById(`cable-${idx}`);
      if (path) {
        path.setAttribute('stroke', 'rgba(129, 140, 248, 0.25)');
        path.setAttribute('stroke-width', '1.5');
        path.setAttribute('stroke-dasharray', '4,4');
      }
    });
  });
});
