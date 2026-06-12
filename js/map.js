document.addEventListener('DOMContentLoaded', () => {
  initNetworkMap();
  initHomeMapTooltips();
});

const facilities = {
  auckland: { id: 'auckland', name: 'Auckland (HQ)', size: '45,000 m²' },
  hamilton: { id: 'hamilton', name: 'Hamilton', size: '32,000 m²' },
  wellington: { id: 'wellington', name: 'Wellington', size: '28,000 m²' },
  christchurch: { id: 'christchurch', name: 'Christchurch', size: '38,000 m²' },
  dunedin: { id: 'dunedin', name: 'Dunedin', size: '37,000 m²' }
};

function initNetworkMap() {
  const markers = document.querySelectorAll('.map-marker[data-facility]');
  const cards = document.querySelectorAll('.facility-card[data-facility]');

  if (!markers.length) return;

  markers.forEach(marker => {
    const facilityId = marker.dataset.facility;

    marker.addEventListener('mouseenter', () => highlightFacility(facilityId));
    marker.addEventListener('mouseleave', () => clearHighlight());
    marker.addEventListener('click', () => highlightFacility(facilityId));

    marker.addEventListener('mousemove', (e) => {
      const tooltip = document.querySelector('.map-tooltip');
      if (!tooltip) return;
      const rect = marker.closest('.map-container').getBoundingClientRect();
      tooltip.style.left = (e.clientX - rect.left + 12) + 'px';
      tooltip.style.top = (e.clientY - rect.top - 40) + 'px';
    });
  });

  function highlightFacility(id) {
    markers.forEach(m => m.classList.toggle('active', m.dataset.facility === id));
    cards.forEach(c => c.classList.toggle('active', c.dataset.facility === id));

    const tooltip = document.querySelector('.map-tooltip');
    if (tooltip && facilities[id]) {
      tooltip.querySelector('.map-tooltip-name').textContent = facilities[id].name;
      tooltip.querySelector('.map-tooltip-size').textContent = facilities[id].size;
      tooltip.classList.add('visible');
    }
  }

  function clearHighlight() {
    markers.forEach(m => m.classList.remove('active'));
    cards.forEach(c => c.classList.remove('active'));
    const tooltip = document.querySelector('.map-tooltip');
    if (tooltip) tooltip.classList.remove('visible');
  }

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => highlightFacility(card.dataset.facility));
    card.addEventListener('mouseleave', () => clearHighlight());
  });

  initMapRouteDraw();
}

function initHomeMapTooltips() {
  const homeMarkers = document.querySelectorAll('.home-map-wrap .map-marker[data-facility]');
  if (!homeMarkers.length) return;

  homeMarkers.forEach(marker => {
    marker.addEventListener('mouseenter', () => {
      const id = marker.dataset.facility;
      const wrap = marker.closest('.home-map-wrap');
      const tooltip = wrap.querySelector('.map-tooltip');
      const svg = wrap.querySelector('.nz-map');
      if (!tooltip || !facilities[id] || !svg) return;

      tooltip.querySelector('.map-tooltip-name').textContent = facilities[id].name;
      tooltip.querySelector('.map-tooltip-size').textContent = facilities[id].size;

      const transform = marker.getAttribute('transform');
      const match = transform && transform.match(/translate\(([^,]+),\s*([^)]+)\)/);
      if (match) {
        const svgRect = svg.getBoundingClientRect();
        const x = (parseFloat(match[1]) / 400) * svgRect.width;
        const y = (parseFloat(match[2]) / 600) * svgRect.height;
        tooltip.style.left = x + 'px';
        tooltip.style.top = (y - 50) + 'px';
      }
      tooltip.classList.add('visible');
    });

    marker.addEventListener('mouseleave', () => {
      const tooltip = marker.closest('.home-map-wrap').querySelector('.map-tooltip');
      if (tooltip) tooltip.classList.remove('visible');
    });
  });
}

function initMapRouteDraw() {
  const routes = document.querySelectorAll('.map-routes .route-path');
  if (!routes.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        routes.forEach((route, i) => {
          setTimeout(() => route.classList.add('drawn'), i * 200);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const mapContainer = document.querySelector('.map-container');
  if (mapContainer) observer.observe(mapContainer);
}
