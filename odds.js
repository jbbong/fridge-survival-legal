// 서버가 추첨에 쓰는 rules.json을 그대로 읽어 표시한다.
const NAMES = {"magnet.horseshoe": ["Horseshoe", "말굽"], "magnet.sun": ["Sun", "태양"], "magnet.moon": ["Moon", "달"], "magnet.ship": ["Sailing Ship", "범선"], "magnet.lighthouse": ["Lighthouse", "등대"], "magnet.knife": ["Chef's Knife", "식칼"], "magnet.pan": ["Frying Pan", "프라이팬"], "magnet.duck": ["Rubber Duck", "오리"], "magnet.cactus": ["Cactus", "선인장"], "magnet.camera": ["Camera", "사진기"], "magnet.key": ["Old Key", "열쇠"], "magnet.anchor": ["Anchor", "닻"], "magnet.crown": ["Crown", "왕관"], "magnet.bolt": ["Lightning Bolt", "번개"], "magnet.shield": ["Shield", "방패"], "magnet.clock": ["Clock", "시계"], "magnet.volcano": ["Volcano", "화산"], "magnet.whale": ["Whale", "고래"], "magnet.dragon": ["Golden Dragon", "황금 용"], "magnet.phoenix": ["Phoenix", "불사조"], "hero.milk": ["Milk Knight", "우유 기사"], "hero.butter": ["Butter Brawler", "버터 투사"], "hero.carrot": ["Carrot Assassin", "당근 암살자"], "hero.can": ["Tin Can Juggernaut", "통조림 중갑병"], "hero.corn": ["Corn Artillerist", "옥수수 포병"], "hero.water": ["Water Mage", "물의 마도사"], "hero.strawberry": ["Strawberry Sniper", "딸기 저격수"], "hero.soda": ["Soda Gunner", "탄산 포격수"], "hero.pickle": ["Pickle Alchemist", "피클 연금술사"], "hero.chili": ["Chili Pyromancer", "고추 화염술사"], "hero.ice": ["Ice Empress", "얼음 여제"], "hero.lemon": ["Lemon Stormcaller", "레몬 번개술사"], "hero.tuna": ["Tuna Swordsman", "참치 검객"], "hero.bluecheese": ["Blue Cheese Lord", "블루치즈 군주"], "hero.honey": ["Honey Queen", "꿀의 여왕"]};
const GRADES = ['Normal / 노말', 'Rare / 희귀', 'Epic / 영웅', 'Legendary / 전설'];
fetch('rules.json').then(r => r.json()).then(R => {
  const root = document.getElementById('tables');
  root.textContent = '';
  const put = (parent, tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; parent.append(e); return e; };
  for (const [kind, title] of [['hero', 'Warriors / 전사 뽑기'], ['magnet', 'Magnets / 자석 뽑기']]) {
    const box = put(root, 'section'), grade = kind === 'hero' ? id => R.heroes[id] : id => R.magnets[id].grade;
    const ids = Object.keys(kind === 'hero' ? R.heroes : R.magnets);
    put(box, 'h2', title);
    const table = put(box, 'table');
    for (const g of [3, 2, 1, 0]) {
      const list = ids.filter(id => grade(id) === g), head = put(table, 'tr');
      put(head, 'th', GRADES[g]); put(head, 'th', (R.odds[g] / 1e4).toFixed(4) + '%');
      for (const id of list) { const row = put(table, 'tr'); put(row, 'td', NAMES[kind + '.' + id].join(' / ')); put(row, 'td', (R.odds[g] / 1e4 / list.length).toFixed(4) + '%'); }
    }
  }
}).catch(() => { document.getElementById('tables').textContent = 'Could not load the table. / 표를 불러오지 못했습니다.'; });
