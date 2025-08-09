
function pad(n) {
  return n.toString().padStart(2, '0');
}

function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const isAM = h < 12;
  const hh = ((h + 11) % 12) + 1; // 12-hour format
  const mm = now.getMinutes();
  const ss = now.getSeconds();

  document.getElementById('time').firstChild &&
    (document.getElementById('time').firstChild.nodeValue = pad(hh) + ':' + pad(mm) + ':' + pad(ss) + ' ');
  document.getElementById('ampm').textContent = isAM ? 'AM' : 'PM';

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('date').textContent = now.toLocaleDateString(undefined, options);
}

// Initial update + sync with the next second
updateClock();
setTimeout(function(){
  updateClock();
  setInterval(updateClock, 1000);
}, 1000 - (new Date()).getMilliseconds());
