(function () {
  var el = document.getElementById('map');
  if (!el || !window.L || !window.TOUR_STOPS) return;
  var stops = window.TOUR_STOPS, cur = window.TOUR_CURRENT;
  var map = L.map(el, { scrollWheelZoom: false, tap: true });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  var main = stops.filter(function (s) { return !s.detour; });
  var line = main.map(function (s) { return [s.lat, s.lng]; });
  L.polyline(line, { color: '#b5442a', weight: 4, opacity: 0.75, dashArray: '6 8' }).addTo(map);
  stops.filter(function (s) { return s.detour; }).forEach(function (d) {
    var from = main.filter(function (s) { return s.n === Math.floor(d.n); })[0];
    if (from) L.polyline([[from.lat, from.lng], [d.lat, d.lng]], { color: '#a7782b', weight: 3, opacity: 0.85, dashArray: '2 6' }).addTo(map);
  });

  stops.forEach(function (s) {
    var active = cur === s.n;
    var icon = L.divIcon({
      className: 'pin' + (active ? ' pin-active' : '') + (s.detour ? ' pin-detour' : '') + (s.seasonal ? ' pin-seasonal' : ''),
      html: '<span>' + s.label + '</span>',
      iconSize: active ? [34, 34] : [26, 26],
      iconAnchor: active ? [17, 17] : [13, 13]
    });
    L.marker([s.lat, s.lng], { icon: icon, zIndexOffset: active ? 1000 : 0 })
      .addTo(map)
      .bindPopup('<a href="' + s.url + '"><strong>' + (s.detour ? 'Detour: ' : s.seasonal ? '★ ' : s.n + '. ') + s.title + '</strong></a>');
  });

  if (cur) {
    var c = stops.filter(function (s) { return s.n === cur; })[0];
    map.setView([c.lat, c.lng], 17);
  } else {
    map.fitBounds(L.latLngBounds(stops.map(function (s) { return [s.lat, s.lng]; })), { padding: [24, 24] });
  }

  var me = null;
  function locate() {
    if (!navigator.geolocation) return alert('Location is not available in this browser.');
    navigator.geolocation.getCurrentPosition(function (pos) {
      var ll = [pos.coords.latitude, pos.coords.longitude];
      if (me) me.setLatLng(ll); else me = L.circleMarker(ll, { radius: 8, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).addTo(map);
      map.setView(ll, 17);
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, function () { alert('Could not get your location.'); }, { enableHighAccuracy: true, timeout: 10000 });
  }
  document.querySelectorAll('[data-locate]').forEach(function (b) { b.addEventListener('click', locate); });
})();
