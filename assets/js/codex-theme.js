(() => {
  const script = document.currentScript;
  const root = script?.dataset.root || '';
  const sections = [
    ['История Мериона', 'Histori_Merion/pervaya-era.html'],
    ['История Эльхара', 'History/history-elhar.html'],
    ['Библиотека', 'BiblioRionisi/library-rionisia.html'],
    ['География', 'GeografMerion/geography-merion.html'],
    ['Персонажи', 'Personagi/PersonagiIgrokov.html'],
    ['Гильдии', 'Gildii/Gildii.html'],
    ['Расы', 'Race/race.html']
  ];
  const path = location.pathname.toLowerCase();
  const special = path.endsWith('/maksimilianbarsodi.html') ? 'barsodi'
    : path.endsWith('/gadrifiliy_valti.html') ? 'gadrifiliy' : '';
  if (special) document.body.dataset.specialPage = special;

  const section = path.includes('/race/') ? 'races'
    : path.includes('/biblio') ? 'library'
    : path.includes('/geograf') ? 'geography'
    : path.includes('/gildii') ? 'guilds'
    : path.includes('/personagi') ? 'characters'
    : path.includes('/histori_merion') ? 'history'
    : path.includes('/history/') ? 'elhar' : 'archive';
  document.body.dataset.codexSection = section;
  const img = (name) => `${root}assets/images/${name}.webp`;
  const jpg = (name) => `${root}assets/images/${name}.jpg`;
  const rootAsset = (name) => `${root}${name}`;

  if (document.body.classList.contains('home-page')) {
    const toggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.home-nav');
    toggle?.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '✕' : '☰';
    });
    return;
  }

  if (!document.querySelector('.codex-global-nav')) {
    const nav = document.createElement('nav');
    nav.className = `codex-global-nav${special ? ' codex-special-nav' : ''}`;
    nav.setAttribute('aria-label', 'Навигация по архиву');
    const brand = document.createElement('a');
    brand.className = 'codex-brand';
    brand.href = root + 'index.html';
    brand.innerHTML = '<span class="codex-brand-mark">✥</span><span>Хроники Эльхара<small>Архивы мира Мерион</small></span>';
    const toggle = document.createElement('button');
    toggle.className = 'codex-toggle'; toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Открыть навигацию');
    toggle.textContent = 'Разделы ☰';
    const links = document.createElement('div'); links.className = 'codex-links';
    sections.forEach(([label, href]) => {
      const a = document.createElement('a'); a.href = root + href; a.textContent = label;
      if (path.endsWith('/' + href.toLowerCase())) a.setAttribute('aria-current', 'page');
      links.appendChild(a);
    });
    nav.append(brand, toggle, links); document.body.insertBefore(nav, document.body.firstChild);
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? 'Закрыть ✕' : 'Разделы ☰';
    });
  }

  // These two character biographies intentionally retain their original bespoke art direction.
  // Only the archive navigation is added; no global parchment skin or automatic card art is applied.
  if (special) return;

  const regionMaps = {
    goedros: 'GeografMerion/Goedros/images/goedros-map.jpg',
    zeler: 'GeografMerion/Zelerian/zelerien-map.png',
    minakore: 'GeografMerion/Min-akore/images/min-akore-map.jpg',
    poedrum: 'GeografMerion/Poedrum/images/poedrum-map.jpg',
    miahos: 'GeografMerion/Miahos/images/miahos-map.jpg',
    andora: 'GeografMerion/Andora/images/andora-map.jpg',
    ankaria: 'GeografMerion/Ankaria/images/ankaria-map.jpg',
    nerbyer: 'GeografMerion/Nerbyer/images/nerbyer-map.jpg',
    vareyman: 'GeografMerion/Vareyman/images/vareyman-map.jpg'
  };
  const pool = [
    'plate-elven-city','plate-dwarven-hold','plate-sacred-grove','plate-moon-castle','plate-guildhall','plate-astral-study',
    'plate-library','plate-map','plate-mountains','plate-ruins','plate-peoples','plate-heraldry',
    'race-humans','race-tangars','race-magleids','race-keoltsy','race-orcs','race-insoly',
    'portrait-archivist','portrait-dwarven-guardian','portrait-elf-scholar','portrait-moon-elf','portrait-ranger','portrait-sea-elf',
    'elhara-hero','history-ruins','geography-mountains','library-archive','guild-heraldry','world-map'
  ];
  const jpgNames = new Set(['elhara-hero','history-ruins','geography-mountains','library-archive','guild-heraldry','world-map',
    'portrait-archivist','portrait-dwarven-guardian','portrait-elf-scholar','portrait-moon-elf','portrait-ranger','portrait-sea-elf']);

  const pathArt = [
    [/goedros\//i, regionMaps.goedros], [/zelerian\//i, regionMaps.zeler], [/min-akore\//i, regionMaps.minakore],
    [/poedrum\//i, regionMaps.poedrum], [/miahos\//i, regionMaps.miahos], [/andora\//i, regionMaps.andora],
    [/ankaria\//i, regionMaps.ankaria], [/nerbyer\//i, regionMaps.nerbyer], [/vareyman\//i, regionMaps.vareyman]
  ];
  const keywordArt = [
    [/неклюд|зверин/i,'portrait-ranger'],[/инсол/i,'race-insoly'],[/вампир/i,'plate-moon-castle'],[/наверг|нежить/i,'plate-ruins'],
    [/нярл|демон|астрал|звезд|космос/i,'plate-astral-study'],[/оборот/i,'portrait-ranger'],[/валхигер/i,'portrait-dwarven-guardian'],
    [/русал|морск|океан/i,'portrait-sea-elf'],[/волетр/i,'portrait-moon-elf'],[/ласиэр|ледян/i,'portrait-moon-elf'],[/варан/i,'plate-moon-castle'],
    [/эльфинит|маглейд/i,'race-magleids'],[/тангар|дварф|гном/i,'race-tangars'],[/человек|люди/i,'race-humans'],[/кеол/i,'race-keoltsy'],[/орк/i,'race-orcs'],[/ювар/i,'plate-peoples'],
    [/мэрф/i,'plate-elven-city'],[/вальд/i,'plate-guildhall'],[/мергер|техномаг/i,'plate-astral-study'],[/эниборум|дух/i,'plate-sacred-grove'],
    [/гильд|орден|союз/i,'plate-guildhall'],[/книг|библиот|трактат/i,'plate-library'],[/карт|географ|континент/i,'plate-map'],[/эльхар/i,'plate-elven-city'],
    [/лес|зелерь|роща/i,'plate-sacred-grove'],[/гор|гоэдрос|хребет/i,'plate-mountains'],[/эпох|руин|истори/i,'plate-ruins'],
    [/замок|крепост/i,'plate-moon-castle'],[/персонаж|герой|профиль/i,'plate-peoples']
  ];

  const usedOnPage = new Set();
  function pickArt(card,index){
    const href=(card.getAttribute('href')||'');
    const hay=href+' '+(card.innerText||'');
    for(const [re,asset] of pathArt){ if(re.test(href)) return {asset, path:true}; }
    let candidate='';
    for(const [re,name] of keywordArt){ if(re.test(hay)){candidate=name;break;} }
    const candidates=[candidate,...pool.slice(index%pool.length),...pool];
    const name=candidates.find(x=>x && !usedOnPage.has(x)) || pool[index%pool.length];
    usedOnPage.add(name);
    return {asset:name,path:false};
  }
  const cards=[...document.querySelectorAll('a.card, .race-section .card, .region-card, .menu .card, .card-grid .card, .category-card')];
  const cardParents = new Set(cards.map(card => card.parentElement).filter(Boolean));
  cardParents.forEach(parent => { if(parent.classList.contains('grid')) parent.classList.add('codex-card-grid'); });
  cards.forEach((card,index)=>{
    if(card.querySelector('img')){card.classList.add('codex-illustrated-card');card.querySelectorAll('img').forEach(im=>im.classList.add('codex-image'));return;}
    if(!card.querySelector('.codex-card-art')){
      const art=document.createElement('span'); art.className='codex-card-art'; art.setAttribute('aria-hidden','true');
      const choice=pickArt(card,index);
      let url;
      if(choice.path) url=rootAsset(choice.asset);
      else url=jpgNames.has(choice.asset)?jpg(choice.asset):img(choice.asset);
      art.style.backgroundImage=`url("${url}")`;
      card.insertBefore(art,card.firstChild);
    }
    card.classList.add('codex-illustrated-card');
  });
  document.querySelectorAll('img').forEach(image=>image.classList.add('codex-image'));
})();
