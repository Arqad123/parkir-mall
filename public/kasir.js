const rp = n => 'Rp ' + n.toLocaleString('id-ID');
function hitung() {
  let total = 0, baris = '';
  document.querySelectorAll('.item').forEach(el => {
    const q = parseInt(el.querySelector('input').value || 0, 10), h = +el.dataset.harga;
    if (q > 0) { total += q * h; baris += `<div class="l"><span>${q} x ${el.dataset.nama}</span><span>${rp(q * h)}</span></div>`; }
  });
  document.getElementById('isi').innerHTML = baris || '<div style="color:#888">Belum ada pesanan.</div>';
  document.getElementById('total').textContent = rp(total);
}
document.querySelectorAll('.qty button').forEach(b => b.addEventListener('click', () => {
  const i = b.parentElement.querySelector('input'); i.value = Math.max(0, (+i.value || 0) + (+b.dataset.d)); hitung();
}));
document.querySelectorAll('input').forEach(i => i.addEventListener('input', hitung));
hitung();
