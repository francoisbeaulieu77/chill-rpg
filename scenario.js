import { campaign, dialogues, inquiry } from './places-s1.js';
import { dialogueMedia } from './dialogue-media.js';

const names = ['Lucie', 'Yvon', 'Dominique', 'Patrice'];
const startingEndurance = [45, 50, 40, 65];
const envoyNames = { Lucie: 'Lucie Barbeau', Yvon: 'Yvon Gauthier', Dominique: 'Dominique Ferland', Patrice: 'Patrice Nolet' };

export function createScenario({ travel, location, status, selectAgent, setThreat, combatEffect }) {
  const panel = document.querySelector('#story');
  const title = document.querySelector('#story-title');
  const text = document.querySelector('#story-text');
  const actions = document.querySelector('#story-actions');
  const portrait = document.querySelector('#story-portrait');
  const closeup = document.querySelector('#story-closeup');
  const speaker = document.querySelector('#story-speaker');
  const next = document.querySelector('#story-next');
  const clock = document.querySelector('#clock');
  const objective = document.querySelector('#objective');
  const flags = {};
  const clues = new Set();
  const visits = new Set();
  const objects = new Map();
  const used = new Set();
  const events = new Set();
  const introduced = new Set();
  const endurance = [...startingEndurance];
  let minutes = 930;
  let combat;
  let finished = false;
  let pendingTravel;
  let eveningRequested = false;
  let advanceLine = null;
  const list = value => Array.isArray(value) ? value : value ? [value] : [];
  const format = value => value.replace(/\[\/?[a-z]+(?:=[^\]]+)?\]/gi, '').replace('|', ' — ');
  const itemCount = key => objects.get(key) ?? 0;

  function condition(rule) {
    if (rule.startsWith('!')) return !condition(rule.slice(1));
    const time = /^heure(>=|<=|<|>)(\d+)$/.exec(rule);
    if (time) {
      const value = Number(time[2]);
      return { '>=': minutes >= value, '<=': minutes <= value, '<': minutes < value, '>': minutes > value }[time[1]];
    }
    const at = rule.indexOf(':');
    const type = rule.slice(0, at);
    const value = rule.slice(at + 1);
    if (type === 'au_moins') {
      const [count, ...rules] = value.split(':');
      return rules.join(':').split(',').filter(condition).length >= Number(count);
    }
    if (type === 'drapeau') return Boolean(flags[value]);
    if (type === 'indice') return clues.has(value);
    if (type === 'objet') return itemCount(value) > 0;
    if (type === 'visite') return visits.has(value);
    if (type === 'lieu') return location() === value;
    if (type === 'envoye_debout') return endurance[names.findIndex(name => name.toLowerCase() === value)] > 0;
    return false;
  }
  const allowed = rules => (rules ?? []).every(condition);

  function update() {
    const time = minutes % 1440;
    clock.textContent = Math.floor(time / 60) + ' h ' + String(time % 60).padStart(2, '0');
    objective.textContent = finished ? 'Dossier classé · Scénario 1 terminé'
      : flags.bonhomme_detruit ? 'Remettre le sac et faire rapport à Armand'
      : combat ? 'Survivre à la rencontre et protéger les enfants'
      : flags.escalier_ouvert ? 'Préparer le feu et descendre sous Saint-Côme'
      : condition('au_moins:1:indice:repaire,indice:sable_nord,drapeau:elodie_prise') ? 'Suivre la piste jusqu’au pensionnat'
      : flags.briefing_fait ? 'Recouper les disparitions à Charlesbourg' : 'Lire le dossier sur la table de SAVE';
  }

  function show(heading, lines, choices) {
    panel.dataset.mode = 'menu';
    advanceLine = null;
    next.hidden = speaker.hidden = portrait.hidden = closeup.hidden = true;
    title.textContent = heading;
    text.replaceChildren(...lines.map(line => {
      const p = document.createElement('p');
      p.textContent = format(line);
      return p;
    }));
    text.scrollTop = 0;
    actions.replaceChildren(...choices.map(choice => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice.label;
      button.disabled = Boolean(choice.disabled);
      button.addEventListener('click', choice.run);
      return button;
    }));
    if (!panel.open) panel.showModal();
    update();
  }

  function formattedLine(paragraph, value) {
    const stack = [paragraph];
    for (const part of value.split(/(\[\/?[a-z]+(?:=[^\]]+)?\])/gi)) {
      if (/^\[(i|b)\]$/i.test(part)) {
        const element = document.createElement(part[1].toLowerCase() === 'i' ? 'em' : 'strong');
        stack.at(-1).append(element);
        stack.push(element);
      } else if (/^\[\/(i|b)\]$/i.test(part)) {
        if (stack.length > 1) stack.pop();
      } else if (!/^\[\/?[a-z]+(?:=[^\]]+)?\]$/i.test(part)) {
        stack.at(-1).append(part);
      }
    }
  }

  function dialogueView(node, choices, continuation) {
    panel.dataset.mode = 'dialogue';
    title.textContent = 'Dialogue';
    const image = dialogueMedia[node.image];
    closeup.hidden = !image;
    if (image) {
      closeup.src = image;
      closeup.alt = 'Pièce examinée';
    }
    let page = 0;
    const lines = node.lignes.length ? node.lignes : [''];
    function renderLine() {
      const line = lines[page];
      const separator = line.indexOf('|');
      const [key, source] = separator >= 0 ? line.slice(0, separator).split('@') : ['', ''];
      const words = separator >= 0 ? line.slice(separator + 1) : line;
      const name = envoyNames[key] ?? campaign.personnes[key]?.nom ?? key;
      speaker.hidden = !key || format(words).trimStart().startsWith(name.split(' ')[0] + ' ');
      speaker.textContent = name + (source ? ' — ' + source.trim() : '');
      portrait.hidden = !dialogueMedia[key];
      if (!portrait.hidden) {
        portrait.src = dialogueMedia[key];
        portrait.alt = name;
      }
      const paragraph = document.createElement('p');
      if (!key || !words.includes('«')) paragraph.classList.add('narration');
      paragraph.style.fontStyle = key ? '' : 'italic';
      formattedLine(paragraph, words);
      text.replaceChildren(paragraph);
      const last = page === lines.length - 1;
      actions.replaceChildren();
      if (last) for (const [i, choice] of choices.entries()) {
        const button = document.createElement('button');
        const number = document.createElement('span');
        const label = document.createElement('span');
        button.type = 'button';
        number.className = 'choice-number';
        number.setAttribute('aria-hidden', 'true');
        number.textContent = (i + 1) + '.';
        label.textContent = choice.label;
        button.append(number, label);
        if (choice.note) {
          const note = document.createElement('span');
          note.className = 'choice-note';
          note.dataset.late = String(choice.late);
          note.textContent = choice.note;
          button.append(note);
        }
        button.addEventListener('click', choice.run);
        actions.append(button);
      }
      advanceLine = !last ? () => { page++; renderLine(); } : choices.length ? null : continuation;
      next.hidden = !advanceLine;
      if (!next.hidden) next.setAttribute('aria-label', last ? 'Continuer le dialogue' : 'Réplique suivante');
    }
    renderLine();
    if (!panel.open) panel.showModal();
    update();
  }

  next.addEventListener('click', () => advanceLine?.());
  panel.addEventListener('click', event => {
    if (panel.dataset.mode === 'dialogue' && !event.target.closest('button')) advanceLine?.();
  });
  panel.addEventListener('keydown', event => {
    if (panel.dataset.mode !== 'dialogue' || event.repeat) return;
    if (/^[1-9]$/.test(event.key)) {
      event.preventDefault();
      actions.children[Number(event.key) - 1]?.click();
    } else if (advanceLine && (event.key === 'Enter' || event.code === 'Space')) {
      event.preventDefault();
      advanceLine();
    }
  });

  function apply(effect = {}) {
    Object.assign(flags, effect.drapeau);
    for (const key of list(effect.indice)) clues.add(key);
    for (const answer of inquiry.reponses_seules) {
      if (answer.par.some(key => clues.has(key))) clues.add(answer.donne);
    }
    for (const key of list(effect.visite)) visits.add(key);
    for (const key of list(effect.objet)) objects.set(key, itemCount(key) + 1);
    for (const key of list(effect.retirer_objet)) objects.set(key, Math.max(0, itemCount(key) - 1));
    minutes += Number(effect.heure) || 0;
    if (effect.attendre_jusqua) minutes = Math.max(minutes, effect.attendre_jusqua);
    if (effect.blessure) endurance[3] = Math.max(1, endurance[3] - 8);
    if (effect.repos) endurance.forEach((hp, i) => { endurance[i] = Math.min(startingEndurance[i], hp + 8); });
    if (effect.volonte || effect.resolution) flags.derniere_epreuve = effect.resolution?.type ?? 'Volonté';
    if (effect.aller) pendingTravel = effect.aller;
    if (effect.attente === 'soiree_entree') eveningRequested = true;
    if (effect.bilan_carnet) pendingTravel = 'carnet';
    update();
  }

  function dispatch(target) {
    if (target === 'dehors') travel(location() === 'pensionnat' ? 'courtyard' : 'quebec');
    else if (target === 'combat:final') startCombat(false);
    else if (target === 'combat:escarmouche') startCombat(true);
    else if (target === 'carnet') journal();
    else if (target === 'bilan') {
      finished = true;
      show('Le Sac de sept heures · terminé', [
        'Les Envoyés remettent leur rapport à SAVE.',
        'Indices consignés : ' + clues.size + '.',
        'Enfants de 1967 retrouvés : ' + ['gilles_sauve', 'louise_sauve', 'rejean_sauve'].filter(key => flags[key]).length + ' sur 3.',
      ], [{ label: 'Fermer le dossier', run: () => panel.close() }]);
    } else if (target?.startsWith('lieu:')) {
      const key = target.slice(5);
      travel(key === 'pensionnat' && location() === 'quebec' ? 'terrain' : key);
    }
  }

  function finishDialogue(back) {
    if (pendingTravel) {
      const target = pendingTravel;
      pendingTravel = null;
      panel.close();
      dispatch(target);
    } else if (back) dialogue(back.key, back.parent, false);
    else {
      panel.close();
      checkEvents();
    }
  }

  function dialogue(key, back = null, enter = true) {
    const node = dialogues[key];
    if (!node) return finishDialogue(back);
    if (enter) apply(node.effets);
    const choices = (node.choix ?? []).flatMap((choice, index) => {
      const marker = key + ':' + index;
      if (!allowed(choice.si) || (choice.une_fois && used.has(marker))) return [];
      const cost = used.has(marker) ? 0 : Number(choice.effets?.heure) || 0;
      const late = cost > 0 && minutes < 1140 && minutes + cost >= 1140;
      const note = [choice.etiquette, cost > 0 ? cost + ' min' : '', late ? '⚠ passe 19 h 00' : ''].filter(Boolean).join(' · ');
      return [{
        label: choice.texte,
        note,
        late,
        run: () => {
          used.add(marker);
          apply(choice.effets && { ...choice.effets, heure: cost });
          const parent = choice.retour ? { key, parent: back } : back;
          let follow = choice.suite;
          if (choice.jet) {
            const roll = Math.ceil(Math.random() * 100);
            const result = roll <= 22 ? 'haute' : roll <= 72 ? 'reussite' : 'echec';
            const outcomes = choice.jet.resultats ?? {};
            follow = outcomes[result] ?? outcomes.reussite ?? outcomes.echec ?? follow;
            if (follow) {
              const test = choice.jet.specialisation ?? choice.jet.competence ?? 'Épreuve';
              show('Jet de ' + test, ['Résultat : ' + roll + ' sur 100.'], [
                { label: 'Voir le résultat', run: () => dialogue(follow, parent) },
              ]);
              return;
            }
          }
          if (follow) dialogue(follow, parent);
          else finishDialogue(parent);
        },
      }];
    });
    dialogueView(node, choices, () => node.suite && !node.fin ? dialogue(node.suite, back) : finishDialogue(back));
  }

  function checkEvents() {
    if (finished || panel.open || combat) return;
    for (const event of campaign.evenements) {
      if (minutes < event.heure || events.has(event.cle) || !allowed(event.si)) continue;
      events.add(event.cle);
      if (event.drapeau) flags[event.drapeau] = true;
      dialogue(event.dialogue);
      break;
    }
  }

  function enterPlace(key, intro) {
    const first = !introduced.has(key);
    visits.add(key);
    introduced.add(key);
    update();
    if (key === 'martel' && eveningRequested && minutes < 1140) {
      eveningRequested = false;
      dialogue('soiree_entree');
      return;
    }
    if (!combat && first && intro) dialogue(intro);
    else checkEvents();
  }

  function useDoor(key) {
    const door = campaign.portes.find(entry => entry.lieu === (key === 'terrain' ? 'pensionnat' : key));
    if (door && !allowed(door.si)) {
      status.textContent = door.ferme ?? 'Le dossier de SAVE indique par où commencer.';
      return;
    }
    minutes += 8;
    if (door?.dialogue) dialogue(door.dialogue);
    else travel(key);
  }

  function journal() {
    const notes = [...clues].map(key => {
      const card = inquiry.cartes[key];
      return card ? card.titre + ' — ' + card.texte : key.replaceAll('_', ' ');
    });
    const carried = [...objects].filter(([, count]) => count > 0)
      .map(([key, count]) => key.replaceAll('_', ' ') + (count > 1 ? ' × ' + count : ''));
    const sourceClues = [...clues].filter(key => inquiry.cartes[key]?.sorte !== 'reponse');
    show('Carnet de SAVE', [objective.textContent, ...notes, 'Équipement : ' + (carried.join(', ') || 'rien de ramassé.')], [
      { label: 'Recouper deux indices', disabled: sourceClues.length < 2, run: () => chooseClue(sourceClues) },
      { label: 'Refermer le carnet', run: () => { panel.close(); checkEvents(); } },
    ]);
  }

  function chooseClue(available, first = null) {
    show('Recouper les indices', [first ? 'Avec quoi comparer « ' + clueTitle(first) + ' » ?' : 'Choisis un premier indice.'], [
      ...available.filter(key => key !== first).map(key => ({
        label: clueTitle(key),
        run: () => first ? compareClues(first, key) : chooseClue(available, key),
      })),
      { label: 'Retour au carnet', run: journal },
    ]);
  }

  function clueTitle(key) {
    return inquiry.cartes[key]?.titre ?? key.replaceAll('_', ' ');
  }

  function compareClues(first, second) {
    const independent = inquiry.retournement;
    if ((independent.A.includes(first) && independent.B.includes(second))
        || (independent.A.includes(second) && independent.B.includes(first))) {
      show('Les enfants de 1967', [independent.texte, ...independent.conclusion.map(line => line.join(' — '))],
        [{ label: 'Retour au carnet', run: journal }]);
      return;
    }
    for (const [key, relation] of Object.entries(inquiry.rapprochements)) {
      const match = relation.comparaisons.find(({ entre: [a, b] }) =>
        (relation.familles[a].includes(first) && relation.familles[b].includes(second))
        || (relation.familles[b].includes(first) && relation.familles[a].includes(second)));
      if (!match) continue;
      const question = inquiry.questions.find(item => item.rapprochement === key);
      const responses = match.verifier ? [] : relation.propositions.map(proposal => ({
        label: proposal.texte,
        run: () => {
          if (proposal.juste) {
            if (question?.reponse) clues.add(question.reponse);
            if (relation.drapeau) flags[relation.drapeau] = true;
            const variants = (relation.conclusion_si ?? []).filter(variant => allowed(variant.si));
            for (const variant of variants) for (const clue of list(variant.indice)) clues.add(clue);
            const lines = [...relation.conclusion, ...variants.flatMap(variant => variant.lignes ?? [])];
            show('Déduction consignée', [...lines.map(line => line.join(' — ')), relation.prepare].filter(Boolean),
              [{ label: 'Retour au carnet', run: journal }]);
          } else {
            show('Hypothèse à revoir', [proposal.objection], [
              { label: 'Revoir le rapprochement', run: () => compareClues(first, second) },
              { label: 'Retour au carnet', run: journal },
            ]);
          }
        },
      }));
      show(question?.question ?? 'Rapprochement', [match.texte], [...responses, { label: 'Retour au carnet', run: journal }]);
      return;
    }
    show('Rapprochement', [inquiry.sans_rapport], [{ label: 'Retour au carnet', run: journal }]);
  }

  function startCombat(ambush) {
    combat = { ambush, hp: ambush ? 21 : 40, round: 1, turn: 0, stagger: 0, guard: false,
      charges: flags.bruleur_pret ? 3 : itemCount('carburant') || clues.has('feu') ? 2 : 1,
      opened: new Set() };
    if (!ambush) travel('sept_portes');
    setThreat(true);
    combatView('Le Bonhomme Sept-Heures avance dans la pénombre.');
  }

  function combatView(message) {
    const { turn, hp, round, charges, ambush } = combat;
    selectAgent(turn);
    const door = [1, 2, 3, 4, 5, 6].find(number => !combat.opened.has(number));
    show(ambush ? 'Il est revenu' : 'Combat · Les Sept Portes', [
      message,
      'Round ' + round + ' · Au tour de ' + names[turn] + ' · Bonhomme : ' + hp + ' endurance',
      names.map((name, i) => name + ' ' + endurance[i] + '/' + startingEndurance[i]).join(' · '),
      'Flammes préparées : ' + charges,
    ], [
      { label: 'Frapper', run: () => combatAction('strike') },
      { label: 'Attaquer avec le feu', run: () => combatAction('fire') },
      { label: 'Protéger le groupe', run: () => combatAction('guard') },
      { label: 'Ouvrir la porte ' + (door ?? ''), disabled: ambush || !door, run: () => combatAction('child', door) },
    ]);
  }

  function combatAction(action, door) {
    combatEffect(action);
    const actor = names[combat.turn];
    let message = '';
    if (action === 'fire') {
      const burning = combat.charges > 0;
      if (burning) combat.charges--;
      combat.hp = Math.max(0, combat.hp - (burning ? 12 : 5));
      message = actor + ' l’atteint avec ' + (burning ? 'une flamme vive.' : 'le feu du brûleur. La blessure reste ouverte.');
    } else if (action === 'strike') {
      combat.stagger += 3;
      message = actor + ' le fait reculer. La plaie se referme.';
    } else if (action === 'guard') {
      combat.guard = true;
      message = actor + ' protège les autres des griffes.';
    } else {
      combat.opened.add(door);
      const child = ['Mathis', 'Rosalie', 'Sami', 'Gilles', 'Louise', 'Réjean'][door - 1];
      const flag = ['mathis', 'rosalie', 'sami', 'gilles', 'louise', 'rejean'][door - 1];
      flags[flag + '_sauve'] = true;
      message = actor + ' ouvre la porte. ' + child + ' se sauve vers l’escalier.';
    }
    if (combat.hp === 0) {
      const ambush = combat.ambush;
      combat = null;
      setThreat(false);
      if (ambush) {
        flags.sept_coups = true;
        flags.elodie_sauve = true;
        clues.add('sable_nord');
        show('Élodie est en sécurité', ['Le Bonhomme s’efface. Un filet de sable prend la direction du boisé.'],
          [{ label: 'Reprendre l’enquête', run: () => finishDialogue(null) }]);
      } else {
        flags.bonhomme_detruit = true;
        if (flags.elodie_prise) flags.elodie_sauve = true;
        objects.set('sac_sept_heures', 1);
        dialogue('victoire_finale');
      }
      return;
    }
    const next = endurance.findIndex((hp, i) => hp > 0 && i > combat.turn);
    if (next >= 0) combat.turn = next;
    else {
      const victim = endurance.findIndex(hp => hp === Math.max(...endurance));
      const damage = Math.max(2, (combat.guard ? 7 : 15) - combat.stagger);
      endurance[victim] = Math.max(0, endurance[victim] - damage);
      message += ' Le Bonhomme griffe ' + names[victim] + ' (−' + damage + ').';
      combat.turn = endurance.findIndex(hp => hp > 0);
      combat.round++;
      combat.guard = false;
      combat.stagger = 0;
    }
    if (combat.turn < 0) {
      const ambush = combat.ambush;
      combat = null;
      setThreat(false);
      endurance.splice(0, endurance.length, ...startingEndurance);
      if (ambush) dialogue('elodie_enlevee_escarmouche');
      else dialogue('seconde_nuit');
    } else combatView(message);
  }

  panel.addEventListener('cancel', event => event.preventDefault());
  document.querySelector('#journal').addEventListener('click', journal);
  document.querySelector('#wait').addEventListener('click', () => {
    minutes += 15;
    update();
    checkEvents();
  });
  return { allowed, dialogue, enterPlace, useDoor, update, journal, blocked: () => panel.open };
}
