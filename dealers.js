(function () {
  var input = document.getElementById('dealer-search');
  var list = document.getElementById('dealer-list');
  var status = document.getElementById('dealer-status');
  var dealers = Array.isArray(window.AA_RESCUE_DEALERS) ? window.AA_RESCUE_DEALERS.filter(function (d) { return d && typeof d.name === 'string' && d.name.trim(); }) : [];
  function text(value) { return typeof value === 'string' ? value.trim() : ''; }
  function render() {
    var q = input.value.trim().toLowerCase();
    var matches = dealers.filter(function (d) { return [d.name, d.address, d.city, d.vehicles].map(text).join(' ').toLowerCase().indexOf(q) !== -1; });
    list.replaceChildren();
    status.textContent = !dealers.length ? 'Dealer listings will appear here when available.' : !matches.length ? 'No dealers match your search.' : matches.length + (matches.length === 1 ? ' dealer found' : ' dealers found');
    matches.forEach(function (d) {
      var card = document.createElement('article'); card.className = 'dealer-card';
      var title = document.createElement('h3'); title.textContent = text(d.name); card.appendChild(title);
      function line(label, value) { if (!text(value)) return; var p = document.createElement('p'); var strong = document.createElement('b'); strong.textContent = label + ': '; p.appendChild(strong); p.appendChild(document.createTextNode(text(value))); card.appendChild(p); }
      line('Address', [text(d.address), text(d.city)].filter(Boolean).join(', '));
      line('Vehicles', d.vehicles);
      if (text(d.phone)) { var phone = document.createElement('a'); var digits = text(d.phone).replace(/[^+\d]/g, ''); if (digits && /^\+?\d+$/.test(digits)) { phone.href = 'tel:' + digits; phone.className = 'b by'; phone.textContent = 'Call ' + text(d.phone); card.appendChild(phone); } else line('Phone', d.phone); }
      if (text(d.website)) { try { var url = new URL(d.website); if (url.protocol === 'http:' || url.protocol === 'https:') { var link = document.createElement('a'); link.href = url.href; link.className = 'dealer-website'; link.textContent = 'Visit website'; link.target = '_blank'; link.rel = 'noopener noreferrer'; card.appendChild(link); } } catch (e) {} }
      list.appendChild(card);
    });
  }
  input.addEventListener('input', render); render();
})();
