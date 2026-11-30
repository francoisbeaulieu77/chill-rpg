const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch({channel:process.env.GAME_TEST_BROWSER || 'msedge',args:['--enable-unsafe-swiftshader']});
  try {
    const page = await browser.newPage({viewport:{width:1200,height:850},reducedMotion:'reduce'});
    page.setDefaultTimeout(9000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(pathToFileURL(path.resolve(__dirname, '../index.html')).href);
    const story = page.locator('#story');
    const actions = story.locator('#story-actions');
    const text = story.locator('#story-text');
    const place = page.locator('#location-name');
    const map = page.locator('#map-actions');
        const next = story.locator('#story-next');
    const storyClick = async name => {
      const choice = actions.getByRole('button',{name,exact:typeof name==='string'});
      for(let i=0;i<40;i++) {
        if(await choice.count()) {await choice.click();return;}
        if(await next.isVisible()) {await next.click();if(!await story.isVisible() && name==='Fermer')return;}
        else await page.waitForTimeout(120);
      }
      throw Error('Choice absent: '+name+' / '+await text.textContent());
    };
    const mapClick = async name => {const target=map.getByRole('button',{name,exact:typeof name==='string'});assert.equal(await target.isVisible(),false);await page.locator('#scene-shortcuts summary').click();await target.click();assert.equal(await page.locator('#scene-shortcuts').getAttribute('open'),null);};
    const drain = async () => {
      for(let i=0;i<55 && await story.isVisible();i++) {
        if (await next.isVisible()) {await next.click();continue;} const proceed = actions.getByRole('button',{name:/^(Fermer|Continuer|Pas maintenant|Reprendre|« Non\. »|Finir ce que vous faites ici)$/});
        if (await proceed.count()) await proceed.first().click();
        else if (await actions.getByRole('button').count() === 1) await actions.getByRole('button').first().click();
        else break;
      }
    };
    await text.getByText(/Québec disparaît tôt/).waitFor();
    assert.equal(await text.locator('p').count(), 1);
    for(let i=0;i<4;i++) await page.keyboard.press('Space');
    await story.locator('#story-portrait').waitFor();
    assert.equal(await story.locator('#story-speaker').textContent(),'Armand Verville');
    assert.ok(await story.locator('#story-portrait').evaluate(img=>img.complete && img.naturalWidth>0));
    await drain();
    await mapClick(/table de conférence/);
    await text.getByText(/Les fiches des trois enfants/i).waitFor(); await story.locator('#story-closeup').waitFor();
    await storyClick('Fermer');
    await page.getByRole('button', {name:'Carnet de SAVE'}).click();
    await text.getByText(/Le dessin —/).waitFor();
    await storyClick('Refermer le carnet');
    await mapClick(/porte, vers la fourgonnette/);
    await storyClick('Partir pour Charlesbourg');
    assert.match(await place.textContent(), /Charlesbourg/);
    await mapClick(/Poste de police/);
    assert.match(await place.textContent(), /Poste de police/);
    await drain();
    await mapClick(/porte du poste/);
    await text.waitFor({state:'visible'}); while(await next.isVisible()) await next.click();
    console.log('Police exit choices:',await actions.innerText());
    const leave = actions.getByRole('button',{name:/sortir|partir|quitter/i});
    if (await leave.count()) await leave.first().click();
    await drain();
    assert.match(await place.textContent(), /Charlesbourg/);
    for(let i=0;i<16 && !/19 h/.test(await page.locator('#clock').textContent());i++){
      await page.getByRole('button',{name:'Attendre 15 min'}).click();
      await drain();
      if (await story.isVisible()) {
        console.log('Timed event:', await actions.innerText());
        const stay = actions.getByRole('button',{name:/Finir ce que vous faites/}); if (await stay.count()) await stay.click(); else await actions.getByRole('button').first().click();
        await drain();
      }
    }
    await mapClick(/Terrain du pensionnat/);
    await storyClick(/Suivre le sable/);
    await mapClick('Cour de Saint-Côme');
    await page.getByRole('button',{name:'Porte du pensionnat'}).click();
    await text.getByText(/La piste quitte la route/).waitFor({timeout:15000});
    await drain();
    await mapClick(/mur de plâtre/);
    await storyClick('Suivre le filet de sable');
    await drain();
    await mapClick(/escalier, vers le bas/);
    await storyClick('Descendre'); await next.waitFor(); while(await next.isVisible()) await next.click();
    await story.locator('#story-title').getByText('Combat · Les Sept Portes').waitFor();
    await storyClick('Ouvrir la porte 1');
    for(let i=0;i<10 && await actions.getByRole('button',{name:'Attaquer avec le feu'}).count();i++){
      await storyClick('Attaquer avec le feu');
    }
    await next.waitFor(); await next.click(); await next.click(); await text.getByText(/Mathis, Rosalie et Sami/).waitFor();
    await drain();
    await actions.getByRole('button',{name:'Fermer le dossier',exact:true}).waitFor();
    await storyClick('Le sac');
    await storyClick(/inscrit au registre/);
    await drain();
    await storyClick('Fermer le dossier');
    await drain();
    assert.match(await page.locator('#objective').textContent(),/Scénario 1 terminé/);
    assert.deepEqual(errors, []);
    console.log('Briefing, dossier, carnet, police, horloge, pensionnat, combat et épilogue vérifiés.');
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1;});




