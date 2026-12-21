// Carrito de la demo: vive en localStorage, no envía nada a ningún servidor.
export interface CartItem { id: string; slug: string; name: string; house: string; ml: number; price: number; qty: number; color: string }
const KEY = 'velora-cart';
const FREE_FROM = 50000;

export const fmt = (n: number) => '₡' + new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }).format(n).replace(/\u00a0/g, ' ');
export const getCart = (): CartItem[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const save = (c: CartItem[]) => { localStorage.setItem(KEY, JSON.stringify(c)); document.dispatchEvent(new CustomEvent('cart:change')); };
export const subtotal = (c = getCart()) => c.reduce((s, i) => s + i.price * i.qty, 0);
export const clearCart = () => save([]);

export function addItem(item: Omit<CartItem, 'qty' | 'id'>, qty = 1) {
  const c = getCart();
  const id = `${item.slug}-${item.ml}`;
  const found = c.find((i) => i.id === id);
  if (found) found.qty = Math.min(found.qty + qty, 10); else c.push({ ...item, id, qty });
  save(c);
}
export function setQty(id: string, qty: number) {
  const c = getCart().map((i) => (i.id === id ? { ...i, qty: Math.max(0, Math.min(qty, 10)) } : i)).filter((i) => i.qty > 0);
  save(c);
}

const esc = (s: string) => s.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]!));

export function itemRow(i: CartItem, base: string) {
  return `<li class="flex gap-4 py-4">
    <a href="${base}/producto/${i.slug}/" class="block h-20 w-16 shrink-0 rounded-md" style="background:linear-gradient(160deg,#f1ebe2 55%,${i.color})" aria-hidden="true"></a>
    <div class="flex-1 text-sm">
      <a href="${base}/producto/${i.slug}/" class="font-semibold hover:underline">${esc(i.name)}</a>
      <p class="text-muted">${esc(i.house)} · ${i.ml} ml</p>
      <div class="mt-2 flex items-center gap-3">
        <div class="flex items-center rounded-full border border-line">
          <button class="px-3 py-1" data-qty="${i.id}" data-delta="-1" aria-label="Quitar una unidad">−</button>
          <span class="w-6 text-center" aria-label="Cantidad">${i.qty}</span>
          <button class="px-3 py-1" data-qty="${i.id}" data-delta="1" aria-label="Agregar una unidad">+</button>
        </div>
        <button class="text-xs underline" data-remove="${i.id}">Quitar</button>
      </div>
    </div>
    <p class="text-sm font-semibold">${fmt(i.price * i.qty)}</p>
  </li>`;
}

export function toast(msg: string) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.style.opacity = '1';
  setTimeout(() => (t.style.opacity = '0'), 2200);
}

export function initCart() {
  const base = document.body.dataset.base || '';
  const drawer = document.getElementById('cart-drawer')!;
  const render = () => {
    const c = getCart();
    const count = c.reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll<HTMLElement>('[data-cart-count]').forEach((el) => {
      el.textContent = String(count);
      el.classList.toggle('hidden', count === 0);
      el.classList.toggle('flex', count > 0);
    });
    const list = drawer.querySelector('[data-cart-items]')!;
    list.innerHTML = c.length ? c.map((i) => itemRow(i, base)).join('') : '<li class="py-10 text-center text-sm text-muted">Tu carrito está vacío.</li>';
    drawer.querySelector('[data-cart-subtotal]')!.textContent = fmt(subtotal(c));
    const left = FREE_FROM - subtotal(c);
    const pct = Math.min(100, (subtotal(c) / FREE_FROM) * 100);
    drawer.querySelector('[data-free-ship]')!.innerHTML = c.length
      ? `<p>${left > 0 ? `Te faltan <strong>${fmt(left)}</strong> para envío gratis.` : '<strong>¡Tienes envío gratis!</strong>'}</p>
         <div class="mt-2 h-1.5 rounded-full bg-line"><div class="h-1.5 rounded-full bg-amber" style="width:${pct}%"></div></div>`
      : '';
  };
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const q = t.closest<HTMLElement>('[data-qty]');
    if (q) { const it = getCart().find((i) => i.id === q.dataset.qty); if (it) setQty(it.id, it.qty + Number(q.dataset.delta)); }
    const r = t.closest<HTMLElement>('[data-remove]');
    if (r) setQty(r.dataset.remove!, 0);
    const add = t.closest<HTMLElement>('[data-add]');
    if (add) {
      const d = JSON.parse(add.dataset.add!);
      addItem(d);
      toast(`${d.name} se agregó al carrito`);
      drawer.classList.remove('hidden');
    }
  });
  document.getElementById('cart-open')?.addEventListener('click', () => drawer.classList.remove('hidden'));
  drawer.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', () => drawer.classList.add('hidden')));
  document.addEventListener('cart:change', render);
  window.addEventListener('storage', render);
  render();
}
