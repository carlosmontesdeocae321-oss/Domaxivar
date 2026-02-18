// JS para Domaxivar landing
// - Maneja animaciones al hacer scroll (IntersectionObserver)
// - Genera marcadores de ejemplo en el mapa mock y tooltips

document.addEventListener('DOMContentLoaded', function(){
  // Actualizar año en footer
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  // Reveal on scroll usando IntersectionObserver
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  },{threshold:0.12});

  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

  // Simular marcadores en el mapa mock
  const stores = [
    {name:'Panadería Sol',x:22,y:38},
    {name:'Tienda Verde',x:60,y:20},
    {name:'Café Central',x:48,y:72},
  ];
  const mapContainer = document.getElementById('mock-map');

  function initFallbackMock(){
    if(!mapContainer) return;
    // Marcadores deshabilitados a petición: no crear elementos de marcador.
  }

  // Fallback muy visible (círculos grandes + etiqueta) para asegurar presencia visual
  function createVisibleFallback(){
    if(!mapContainer) return;
    // eliminar marcadores previos de fallback visible
    mapContainer.querySelectorAll('.visible-fallback').forEach(n=>n.remove());
    const visibleNames = ['Panadería Sol','Tienda Verde','Café Central','Farmacia Norte','Librería Luna','Floristería Rosa'];
    for(let i=0;i<6;i++){
      const el = document.createElement('div');
      el.className = 'visible-fallback';
      el.style.position = 'absolute';
      el.style.zIndex = '9998';
      el.style.left = (10 + i*14) + '%';
      el.style.top = (30 + (i%3)*12) + '%';
      el.style.display = 'flex';
      el.style.alignItems = 'center';
      el.style.gap = '8px';

      const dot = document.createElement('div');
      dot.style.width = '20px';
      dot.style.height = '20px';
      dot.style.borderRadius = '50%';
      dot.style.background = '#0ea5ff';
      dot.style.boxShadow = '0 8px 24px rgba(14,165,255,0.22)';

      const lbl = document.createElement('div');
      lbl.textContent = visibleNames[i%visibleNames.length];
      lbl.style.background = 'rgba(2,6,10,0.9)';
      lbl.style.color = '#eaf6ff';
      lbl.style.padding = '8px 10px';
      lbl.style.borderRadius = '12px';
      lbl.style.fontWeight = '800';

      el.appendChild(dot);
      el.appendChild(lbl);
      mapContainer.appendChild(el);
    }
  }

  // Renderizar un mapa estático reemplazando el contenido del contenedor para garantizar visibilidad
  function renderStaticMap(){
    if(!mapContainer) return;
    // Limpiar y construir estructura estática
    mapContainer.innerHTML = '';
    mapContainer.style.background = 'transparent';
    // imagen de fondo
    const img = document.createElement('img');
    img.className = 'map-bg';
    img.src = 'assets/domaxivar4.jpeg';
    img.alt = 'Mapa de tiendas';
    mapContainer.appendChild(img);
    // Marcadores removidos: solo se muestra la imagen de fondo estática.
  }

  function initLeafletMap(){
    if(typeof L === 'undefined') return false;
    const realMapEl = document.getElementById('real-map');
    if(!realMapEl) return false;

    // Center en Quito, Ecuador por defecto
    const center = [-0.1807, -78.4678];
    const map = L.map(realMapEl, {scrollWheelZoom:true}).setView(center, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Marcadores deshabilitados: solo se muestran las teselas del mapa.

    // ocultar imagen de fondo si existe
    const bg = mapContainer && mapContainer.querySelector('.map-bg');
    if(bg) bg.style.opacity = '0';

    return true;
  }

  // Intentar inicializar Leaflet; si falla usar fallback
  const leafletOk = initLeafletMap();
  if(!leafletOk){
      // Forzar uso del mapa estático y fallback para garantizar visibilidad
      try{
        initFallbackMock();
        renderStaticMap();
      }catch(e){
        console.warn('Error inicializando fallback estático', e);
      }
  }

  // Panel de depuración eliminado a solicitud del usuario.

  // Pequeña mejora: cuando se hace click en CTA, hacer un smooth scroll al top del CTA
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });
});
