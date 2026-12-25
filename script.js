/* PERSONALIZE THIS SECTION BEFORE SHARING THE SITE.
   SONGS: Drop MP3s into the music/ folder. Set each track's title and src below.
   PHOTOS: Drop images into memories/ and run refresh-memories.cmd (or node refresh-memories.js).
   The generator also accepts direct image URLs and individual Google Drive share links in randomMemories. */
const siteData = {
  names: { from: 'Marcus', to: 'Kaci' },
  letter: [
    "Hiiii honey baby love, I had no idea someone I've known for only 3 months could ever be so important to me but Kaci your my life my world and my reason and I couldn't imagine ever spending my life without you. soon enough 3 months will turn into 3 years and that into 3 decades and baby there's nobody id rather spend that time with. What we have is so special, I never thought I'd have a best friend with so many of the same interests as me that I can do literally everything with who I am also so unbelievably attracted to. Throughout every phase we've had together, all the great times and even the little turmoil has all brought us closer together and that's so perfect.",
    "I am so excited to spend my future with you, whatever it may entail. To move into our first apartment together and make it ours, claim our first foreign city as our own, get jobs and come home to only each other where we make each other's favorite foods and hold one another so tight. To settle down later and start a family with children and pets where we will enjoy watching each other grow old together. To retire from our work and travel together and tend to our home and children. Through every milestone, I want to do it with you.",
    "Someday my love, we will drive up to the city at night and find our place. We'll spend the night under the city lights. We'll find a precious place in the sand and lie under a blanket and listen to the roar of waves. Someday, under swaying trees, we'll fall asleep and have the same dream.",
    "My moon, my moon, my blue eyed moon, I love u sooooooo much."
  ],
  tracks: [
    { title: 'seeing you for the first time', song: 'Say Yes', duration: 139, src: 'music/say-yes.mp3' },
    { title: 'spending time with you', song: 'Pink Moon', duration: 125, src: 'music/pink-moon.mp4' },
    { title: 'falling in love with you', song: 'I Felt Your Shape', duration: 115, src: 'music/i-felt-your-shape.mp4' },
    { title: 'saying the words', song: 'Made For You', duration: 166, src: 'music/made-for-you.mp4' },
    { title: 'our love', song: 'The Book of Love', duration: 162, src: 'music/the-book-of-love.mp4' },
    { title: 'your boyfriend', song: "I'm the Man Who Loves You", duration: 236, src: 'music/im-the-man-who-loves-you.mp4' },
    { title: 'my girlfriend', song: 'Pale Blue Eyes', duration: 340, src: 'music/pale-blue-eyes.mp4' }
  ],
  randomMemories: [
    // 34 images from the shared KC Google Drive folder (indexed December 24, 2026).
    'https://drive.google.com/file/d/1urnbXiXVhB_Ropn-awM_8xC-tOg6D4XM/view',
    'https://drive.google.com/file/d/1PWjFenm4S0L3-q_rVnHcpOcc1MVBh_Ut/view',
    'https://drive.google.com/file/d/1qbDwzYx7fHOVsIrKyLKEaPeT02FjKS3w/view',
    'https://drive.google.com/file/d/1_DnXOc2Pom29iheCkhvCTREOOYSUXmiz/view',
    'https://drive.google.com/file/d/1xbJ6m2TuZ5HR39aQARR-151lVQWuxQx-/view',
    'https://drive.google.com/file/d/1Rr6rg9-wNMFFyngML1h3BMH5qW_SlMkv/view',
    'https://drive.google.com/file/d/1BlPqUEZnRat0Av_4YuJgx4vp4lu-Ot21/view',
    'https://drive.google.com/file/d/1P8Fa5gQv0KoJjYm74CJ4uCEW3K7ttlGJ/view',
    'https://drive.google.com/file/d/1Euer3V09a3HCdQrVjXW4XuSszoCeM3hl/view',
    'https://drive.google.com/file/d/1OyeGqLjiZGs5yYtkL1KUd58Rli9C2dDD/view',
    'https://drive.google.com/file/d/1G-ZW3tCCJPY1Ux_5zWoYm8Xb7svFdKll/view',
    'https://drive.google.com/file/d/1Y8IlMz7TG4yK2ryWdGEuz7h2tJ4WqVlv/view',
    'https://drive.google.com/file/d/1RrpVmzHeu8Mp4C39YiRT9OvxzgfgQTav/view',
    'https://drive.google.com/file/d/1rONEtN2xXBdlhDjEMv845scxXWKGQubO/view',
    'https://drive.google.com/file/d/1VpTP0jjhSFsF1OuLhB66iSxUWHUGuuxE/view',
    'https://drive.google.com/file/d/1_op5ipY51rsfErN4S9NSE3K47ZKJyjek/view',
    'https://drive.google.com/file/d/1EOhcuPzrZIzfMSPLkuQF-t4fmh0_SBYy/view',
    'https://drive.google.com/file/d/14eB9QDIisPnMRVK_vwIc0zu6i2GdMWmB/view',
    'https://drive.google.com/file/d/1rGs65FaXMQK_HQtck-LkXlFjHtnXwBJ2/view',
    'https://drive.google.com/file/d/15UPHv1KHf-sR-cpvZiWuBUxKZ2JK1ATC/view',
    'https://drive.google.com/file/d/1CJ23LooLF79ipAMTCHc6_BuQ3HjVKFwG/view',
    'https://drive.google.com/file/d/1Oe6T3tNEtr49uRjbSNJfaim98KZPRJ3m/view',
    'https://drive.google.com/file/d/1shCWvJqzguNW49KjJ7-CS64KWMwbC41p/view',
    'https://drive.google.com/file/d/1iWVcO4jaiDE0H7_G4Oj01HHCaLIgccWX/view',
    'https://drive.google.com/file/d/1AML3__gRQsux55R0F4tRhwj85pBIxvB8/view',
    'https://drive.google.com/file/d/1rV172g6p-7Dq3-iEk1yAgTBlj1f15F1-/view',
    'https://drive.google.com/file/d/1Ko-oKTVvQfkqnenARr7tAbFBea8Uo8Kn/view',
    'https://drive.google.com/file/d/1tGhaUaTQBRLjf4vRKhybZUoeKxyUNhuA/view',
    'https://drive.google.com/file/d/1o_2oQ7k_eN9-Cib_7kGiWv7vg2hCA9ET/view',
    'https://drive.google.com/file/d/1V_3Jcp65GJYCFpNoRef_oH2mWnphFzWl/view',
    'https://drive.google.com/file/d/1sxuMFHGcC3Dnawi_31HqQTAAL9Kp5c9v/view',
    'https://drive.google.com/file/d/1WW7Axp5GgOfshjqhv4Ehwe62ehIpcyai/view',
    'https://drive.google.com/file/d/1LBC-CxxKFfxESXtDeSB0CjXMMJAl0Viw/view',
    'https://drive.google.com/file/d/1g4xJ4hHb_Wl_tiftIx_k2hSnj07qGc-F/view',
    // Optional extra images: local paths, direct HTTPS URLs, or individual Google Drive share links.
    // 'memories/our-first-date.jpg',
    // { src: 'memories/our-favorite-night.jpg', caption: 'Our favorite night.' },
    // 'https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing',
  ],
  openWhen: [
    ['its christmas', "Merryyy Christmassss honey i love you sooo much and miss u sooo much omg as of today there's 17 days until i see u which is wayyyyyy tooo long. baby this is our first of so so many christmases together all of which will be soo special and filled with so much love and gifts and spirit and shit. i made this site so you can open it whenever you miss me and see photos of us and listen to one of the love songs alsoooo i got u a Cava gift card that ill send"]
  ]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const audio = $('#audio');
const modal = $('#modal');
const modalTitle = $('#modal-title');
const modalBody = $('#modal-body');
const picker = $('#audio-picker');
const progress = $('#progress');
const play = $('#play');
const objectUrls = new Map();
let currentTrack = 0, shuffle = false, repeat = false, pendingAudio = 0, activeModal = '', toastTimer;
// The opening photo is IMG_0299, which is also in the Drive memory list.
let lastRandomSource = 'https://drive.google.com/file/d/1Rr6rg9-wNMFFyngML1h3BMH5qW_SlMkv/view';
let favoriteTracks = new Set();
try { favoriteTracks = new Set(JSON.parse(localStorage.getItem('our-mix-favorites') || '[]')); } catch (_) {}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}
function element(tag, className, text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
}
function modalButton(text, onClick, secondary = false) {
  const button = element('button', `modal-button${secondary ? ' secondary' : ''}`, text);
  button.type = 'button';
  button.addEventListener('click', onClick);
  return button;
}
function toast(message) {
  const box = $('#toast'); box.textContent = message; box.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { box.hidden = true; }, 3600);
}
function jumpTo(id) {
  const target = document.getElementById(id);
  if (!target) return;
  closeModal();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (id === 'mix') $('#play').focus({preventScroll:true});
}
function showModal(title, mode) {
  activeModal = mode;
  modalTitle.textContent = title;
  modalBody.replaceChildren();
  if (!modal.open) modal.showModal();
  modalBody.scrollTop = 0;
}
function closeModal() { if (modal.open) modal.close(); activeModal = ''; }
$('#close-modal').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
modal.addEventListener('close', () => { activeModal = ''; });

function openLetter() {
  $('#letter-window').classList.remove('minimized','closed');
  showModal('love_letter.txt', 'letter');
  modalBody.append(element('h3', '', `To ${siteData.names.to},`));
  for (const paragraph of siteData.letter) modalBody.append(element('p', '', paragraph));
  const signature = element('p', '', 'Your biggest lover,');
  signature.append(document.createElement('br'), siteData.names.from);
  modalBody.append(signature);
  const hearts = element('div', 'modal-hearts', '♥ '); hearts.append(element('span', '', '♥')); modalBody.append(hearts);
}
function getRandomMemories() {
  const index = Array.isArray(window.memoryFiles) ? window.memoryFiles : [];
  const combined = [...siteData.randomMemories, ...index].map(item => typeof item === 'string' ? {src:item} : item);
  const seen = new Set();
  return combined.filter(item => {
    if (!item || typeof item.src !== 'string' || !item.src.trim() || seen.has(item.src)) return false;
    seen.add(item.src); return true;
  });
}
function driveImage(source) {
  try {
    const url = new URL(source);
    if (url.hostname !== 'drive.google.com') return null;
    const id = url.pathname.match(/\/file\/d\/([\w-]+)/)?.[1] || url.searchParams.get('id');
    if (!id || !/^[\w-]+$/.test(id)) return null;
    const key = url.searchParams.get('resourcekey');
    return `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w1600${key ? '&resourcekey=' + encodeURIComponent(key) : ''}`;
  } catch (_) { return null; }
}
function showRandomMemory() {
  const gallery = getRandomMemories();
  const display = $('#random-memory-display');
  $('#scrapbook').classList.add('is-random');
  display.replaceChildren(); display.hidden = false;
  if (!gallery.length) {
    display.append(element('p', 'random-memory-status', 'No memories yet. Add photos to the memories folder and run refresh-memories.cmd.'));
    return;
  }
  // Avoid showing the same photo twice in a row whenever there is a choice.
  const choices = gallery.length > 1 ? gallery.filter(item => item.src !== lastRandomSource) : gallery;
  const memory = choices[Math.floor(Math.random() * choices.length)];
  lastRandomSource = memory.src;
  // Render a plain image rather than an embedded Drive viewer, so no viewer controls appear.
  const photo = element('img', 'random-memory-image');
  photo.alt = memory.caption || 'A random memory of us';
  photo.referrerPolicy = 'no-referrer';
  photo.addEventListener('error', () => {
    // An image from an earlier draw must not overwrite a newer draw.
    if (display.contains(photo)) photo.replaceWith(element('p', 'random-memory-status', 'This photo could not load. Try another memory.'));
  }, {once:true});
  display.append(photo);
  photo.src = driveImage(memory.src) || memory.src;
  if (memory.caption) display.append(element('p', 'random-memory-caption', memory.caption));
}
function showOpenWhen() {
  showModal('open_when / envelopes', 'openwhen');
  modalBody.append(element('h3', '', 'Open when...'));
  const list = element('div','open-when-list');
  for (const [title, message] of siteData.openWhen) {
    const envelope = element('details');
    envelope.append(element('summary','',title), element('p','',message));
    list.append(envelope);
  }
  modalBody.append(list);
}
function showTrackInfo() {
  showModal('our_mix / track info', 'trackinfo');
  const track = siteData.tracks[currentTrack];
  modalBody.append(element('h3', '', track.title), element('p', '', track.note || ''));
}
function showFavorites() {
  showModal('our_mix / favorites', 'favorites');
  modalBody.append(element('h3', '', 'Your favorites.'));
  const liked = siteData.tracks.map((track, index) => ({track, index})).filter(({index}) => favoriteTracks.has(index));
  if (!liked.length) { modalBody.append(element('p', '', 'Tap the heart beside a track to save it here.')); return; }
  for (const {track, index} of liked) {
    const row = element('div', 'song-upload');
    row.append(element('span', '', track.title), modalButton('Play', () => {closeModal(); selectTrack(index); tryPlay();}));
    modalBody.append(row);
  }
}
function showAudio() {
  showModal('our_mix / add songs', 'audio');
  modalBody.append(element('h3', '', 'Make it our mix.'), element('p', '', 'Choose an audio file for any track. Files loaded here stay on this device for this session.'));
  siteData.tracks.forEach((track, index) => {
    const row = element('div', 'song-upload'); row.append(element('span', '', `${String(index+1).padStart(2,'0')}  ${track.title}`));
    row.append(modalButton(track.src ? 'Replace' : 'Choose file', () => { pendingAudio = index; picker.click(); })); modalBody.append(row);
  });
}
const pages = {letter:openLetter, openwhen:showOpenWhen, random:showRandomMemory, audio:showAudio, trackinfo:showTrackInfo, favorites:showFavorites};
$$('[data-open]').forEach(button => button.addEventListener('click', () => pages[button.dataset.open]?.()));
$$('[data-jump]').forEach(button => button.addEventListener('click', () => jumpTo(button.dataset.jump)));
$$('[data-window]').forEach(button => button.addEventListener('click', () => $('#hero').classList.toggle('is-hidden', button.dataset.window !== 'maximize')));
$$('[data-letter-window]').forEach(button => button.addEventListener('click', () => {
  const letterWindow = $('#letter-window');
  if (button.dataset.letterWindow === 'minimize') letterWindow.classList.toggle('minimized');
  if (button.dataset.letterWindow === 'maximize') letterWindow.classList.remove('minimized','closed');
  if (button.dataset.letterWindow === 'close') { letterWindow.classList.add('closed'); toast('Open love_letter.txt to restore your letter.'); }
}));

function renderTracks() {
  const list = $('#tracks'); list.replaceChildren();
  siteData.tracks.forEach((track, index) => {
    const isActive = index === currentTrack;
    const row = element('div', 'track' + (isActive ? ' active' : '') + (isActive && !audio.paused ? ' playing' : ''));
    const select = element('button','track-select');
    select.setAttribute('aria-label', `Select ${track.title}${track.song ? ` — ${track.song}` : ''}`);
    if (track.song) select.title = track.song;
    if (isActive) select.setAttribute('aria-current','true');
    select.append(element('span','track-number',String(index + 1).padStart(2,'0')),element('span','',track.title));
    select.addEventListener('click', () => selectTrack(index, !audio.paused));
    const favorite = element('button', 'favorite' + (favoriteTracks.has(index) ? ' loved' : ''));
    favorite.setAttribute('aria-label', `${favoriteTracks.has(index) ? 'Remove favorite' : 'Favorite'}: ${track.title}`);
    favorite.setAttribute('aria-pressed', String(favoriteTracks.has(index)));
    if (isActive && !favoriteTracks.has(index)) { const equalizer = element('span','equalizer'); for(let i=0;i<4;i++) equalizer.append(element('i')); favorite.append(equalizer); }
    else favorite.textContent = favoriteTracks.has(index)?'♥':'♡';
    favorite.addEventListener('click', () => { if (favoriteTracks.has(index)) favoriteTracks.delete(index); else favoriteTracks.add(index); try { localStorage.setItem('our-mix-favorites',JSON.stringify([...favoriteTracks])); } catch (_) {} renderTracks(); });
    row.append(select, favorite); list.append(row);
  });
}
function updateProgress() {
  const track = siteData.tracks[currentTrack];
  const length = track.src && Number.isFinite(audio.duration) ? audio.duration : track.duration;
  const time = track.src && Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
  progress.max = length || 1; progress.value = time;
  progress.style.setProperty('--progress', `${length ? (time / length) * 100 : 0}%`);
  $('#elapsed').textContent = formatTime(time); $('#duration').textContent = formatTime(length);
}
function refreshPlayer() { const playing = !audio.paused; play.classList.toggle('is-playing', playing); play.setAttribute('aria-label',playing?'Pause':'Play'); renderTracks(); updateProgress(); }
function selectTrack(index, autoplay = false) {
  if(index<0 || index>=siteData.tracks.length) return;
  if (index !== currentTrack || audio.dataset.track !== String(index)) {
    audio.pause(); currentTrack = index;
    const track = siteData.tracks[index];
    audio.dataset.track = String(index);
    if (track.src) audio.src = track.src; else audio.removeAttribute('src');
    audio.load();
  }
  refreshPlayer();
  if (autoplay && siteData.tracks[index].src) tryPlay();
}
async function tryPlay() {
  const track=siteData.tracks[currentTrack];
  if (!track.src) { pendingAudio=currentTrack; showAudio(); toast('Choose an audio file to play this track.'); return; }
  if (audio.dataset.track !== String(currentTrack)) selectTrack(currentTrack);
  try { await audio.play(); } catch (_) { toast('Song not available. Check the MP3 path in script.js or choose an audio file.'); }
}
play.addEventListener('click', () => { if (audio.paused) tryPlay(); else audio.pause(); });
function nextIndex(direction = 1) {
  if(shuffle && siteData.tracks.length > 1) { const options=siteData.tracks.map((_,i)=>i).filter(i=>i!==currentTrack);return options[Math.floor(Math.random()*options.length)]; }
  return (currentTrack + direction + siteData.tracks.length) % siteData.tracks.length;
}
$('#next').addEventListener('click', () => selectTrack(nextIndex(), !audio.paused));
$('#previous').addEventListener('click', () => { if (audio.currentTime > 3) audio.currentTime=0; else selectTrack(nextIndex(-1), !audio.paused); });
$('#shuffle').addEventListener('click', event => { shuffle=!shuffle;event.currentTarget.setAttribute('aria-pressed',String(shuffle));toast(shuffle?'Shuffle on':'Shuffle off'); });
$('#repeat').addEventListener('click', event => { repeat=!repeat;audio.loop=repeat;event.currentTarget.setAttribute('aria-pressed',String(repeat));toast(repeat?'Repeat on':'Repeat off'); });
progress.addEventListener('input', () => { if (siteData.tracks[currentTrack].src && Number.isFinite(audio.duration)) audio.currentTime=Number(progress.value); else updateProgress(); });
audio.addEventListener('loadedmetadata', updateProgress);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('play', refreshPlayer);
audio.addEventListener('pause', refreshPlayer);
audio.addEventListener('ended', () => { const next=nextIndex();selectTrack(next, Boolean(siteData.tracks[next].src)); });
function rememberObjectUrl(key, file) { if(objectUrls.has(key)) URL.revokeObjectURL(objectUrls.get(key));const url=URL.createObjectURL(file);objectUrls.set(key,url);return url; }
picker.addEventListener('change', () => {
  const file=picker.files[0]; if(!file)return;
  const index=pendingAudio;siteData.tracks[index].src=rememberObjectUrl(`audio:${index}`,file);
  audio.dataset.track=''; selectTrack(index); showAudio(); toast('Song added. Press play to listen.');picker.value='';
});
selectTrack(0);
