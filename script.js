const API_URL = 'https://dummyjson.com/quotes/random';
const ALL_URL = 'https://dummyjson.com/quotes?limit=0';

const CATEGORIES = {
  motivation: /\b(dream|goal|try|never|courage|strength|believe|action)\w*/i,
  love: /\b(love|loved|loves|heart|hearts)\b/i,
  life: /\b(life|live|lives|living)\b/i,
  success: /\b(success|succeed|win|winner|achieve|achievement|failure)\w*/i,
  philosophy: /\b(truth|wisdom|mind|knowledge|think|thought|nature|reality)\w*/i
};

const $ = (id) => document.getElementById(id);
const quoteTextEl = $('quote-text');
const authorEl = $('quote-author');
const button = $('btn');

let allQuotes = [];
let current = null;
let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem('favorites')) || [];
} catch (error) {
  console.error(error);
}

async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function loadAll() {
  if (!allQuotes.length) allQuotes = (await getJSON(ALL_URL)).quotes;
  return allQuotes;
}

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const format = (q) => `«${q.quote}» — ${q.author}`;

function showQuote(q) {
  current = q;
  quoteTextEl.classList.remove('error');
  quoteTextEl.textContent = q.quote;
  quoteTextEl.classList.add('quoted');
  authorEl.textContent = q.author;
  const text = encodeURIComponent(format(q));
  $('telegram').href = `https://t.me/share/url?url=${encodeURIComponent(location.href)}&text=${text}`;
  $('whatsapp').href = `https://wa.me/?text=${text}`;
  $('twitter').href = `https://twitter.com/intent/tweet?text=${text}`;
}

async function loadQuote() {
  button.disabled = true;
  $('status').textContent = '';
  quoteTextEl.textContent = 'Загрузка…';
  authorEl.textContent = '—';
  quoteTextEl.classList.remove('quoted', 'error');
  try {
    const category = $('category').value;
    if (category === 'all') {
      showQuote(await getJSON(API_URL));
    } else {
      const list = (await loadAll()).filter((q) => CATEGORIES[category].test(q.quote));
      showQuote(pick(list));
    }
  } catch (error) {
    console.error(error);
    current = null;
    ['telegram', 'whatsapp', 'twitter'].forEach((id) => $(id).removeAttribute('href'));
    quoteTextEl.classList.add('error');
    quoteTextEl.textContent = 'Не удалось загрузить цитату. Проверьте интернет и попробуйте ещё раз.';
  } finally {
    button.disabled = false;
  }
}

async function loadDaily() {
  try {
    const list = await loadAll();
    const now = new Date();
    const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
    const q = list[day % list.length];
    $('day-text').textContent = q.quote;
    $('day-text').classList.add('quoted');
    $('day-author').textContent = q.author;
  } catch (error) {
    console.error(error);
    $('day-text').textContent = 'Цитата дня недоступна. Обновите страницу.';
  }
}

function makeItem(q, label, onClick) {
  const li = document.createElement('li');
  const p = document.createElement('p');
  const btn = document.createElement('button');
  p.textContent = q.quote;
  p.className = 'quoted';
  const author = document.createElement('small');
  author.textContent = q.author;
  btn.type = 'button';
  btn.textContent = label;
  btn.addEventListener('click', onClick);
  btn.className = label === 'Удалить' ? 'delete' : 'open';
  li.append(p, author, btn);
  return li;
}

function renderFavorites() {
  $('count').textContent = favorites.length;
  $('favorites').replaceChildren(...favorites.map((q) =>
    makeItem(q, 'Удалить', () => {
      favorites = favorites.filter((f) => f.quote !== q.quote);
      storeFavorites();
    })));
  if (!favorites.length) $('favorites').textContent = 'Пока пусто. Нажмите «В избранное» под цитатой.';
}

function storeFavorites() {
  try {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  } catch (error) {
    console.error(error);
  }
  renderFavorites();
}

async function search() {
  try {
    await loadAll();
    const term = $('search').value.trim().toLowerCase();
    const found = term.length < 2 ? [] : allQuotes.filter((q) =>
      `${q.quote} ${q.author}`.toLowerCase().includes(term));
    $('results').replaceChildren(...found.slice(0, 10).map((q) =>
      makeItem(q, 'Открыть', () => {
        showQuote(q);
        quoteTextEl.scrollIntoView({ block: 'center' });
      })));
    $('search-info').textContent = term.length < 2 ? '' :
      `Найдено: ${found.length}${found.length > 10 ? ', показаны первые 10' : ''}`;
  } catch (error) {
    console.error(error);
    $('search-info').textContent = 'Поиск недоступен. Проверьте интернет.';
  }
}

button.addEventListener('click', loadQuote);
$('category').addEventListener('change', loadQuote);
$('search').addEventListener('input', search);
$('save').addEventListener('click', () => {
  if (!current || favorites.some((f) => f.quote === current.quote)) return;
  favorites.push({ quote: current.quote, author: current.author });
  storeFavorites();
});
$('copy').addEventListener('click', async () => {
  if (!current) return;
  try {
    await navigator.clipboard.writeText(format(current));
    $('status').textContent = 'Скопировано';
  } catch (error) {
    $('status').textContent = 'Не удалось скопировать. Выделите текст вручную.';
  }
});

renderFavorites();
loadQuote();
loadDaily();

loadQuote();
loadDaily();
