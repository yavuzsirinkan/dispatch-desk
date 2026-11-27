import asyncio,json
from playwright.async_api import async_playwright
import os
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
PAGE=(ROOT/'index.html').as_uri()
OUTD=Path(os.environ.get('DD_OUT','/tmp/dd-test')); OUTD.mkdir(parents=True,exist_ok=True)
CHROME=os.environ.get('CHROME','/usr/bin/google-chrome')
LAUNCH=dict(executable_path=CHROME,args=['--no-sandbox']) if os.path.exists(CHROME) else dict(args=['--no-sandbox'])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**LAUNCH)
        errs=[]
        pg=await b.new_page(viewport={'width':1400,'height':900})
        pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and 'Failed to load' not in m.text else None)
        await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
        await pg.goto(PAGE)
        # old profile migration
        await pg.evaluate("localStorage.setItem('dd-profile-v3',JSON.stringify({name:'Test',acad:{q:{'1.1_0':1}},mode:'acad',lesson:'1.1'}))")
        await pg.reload()
        info=await pg.evaluate("({v:__dd.PR.acadV,q:Object.keys(__dd.PR.acad.q).length,L:__dd.lessons()})")
        print('migrate',info['v'],info['q'],'lessons',info['L'])
        await pg.click('[data-act=mode][data-m=acad]'); await pg.evaluate("__dd.aview('full')")
        await pg.evaluate("document.querySelectorAll('.rail details').forEach(d=>d.open=true)"); await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=lesson][data-id="3.2"]')
        print('lx boxes',await pg.locator('.lxbox').count(),'deep',await pg.locator('.deepx').count(),'figs',await pg.locator('figure.dgfig').count())
        # answer: first wrong, rest right
        corr=await pg.evaluate("__dd.lq('3.2')")
        order1=await pg.evaluate("[...document.querySelectorAll('.card.q')].map(c=>[...c.querySelectorAll('button')].map(b=>b.dataset.o).join(''))")
        for qi,a in enumerate(corr):
            o=(a+1)%4 if qi==0 else a
            await pg.click(f'[data-act=aquiz][data-l="3.2"][data-q="{qi}"][data-o="{o}"]')
        print('result',await pg.locator('.card.res .big').inner_text(),'done',await pg.evaluate("__dd.done('3.2')"))
        await pg.screenshot(path=str(OUTD/'b_lesson_res.png'),full_page=False)
        await pg.click('[data-act=aretry]')
        order2=await pg.evaluate("[...document.querySelectorAll('.card.q')].map(c=>[...c.querySelectorAll('button')].map(b=>b.dataset.o).join(''))")
        print('orders changed',order1!=order2, order1[:2],order2[:2])
        corr=await pg.evaluate("__dd.lq('3.2')")
        for qi,a in enumerate(corr): await pg.click(f'[data-act=aquiz][data-l="3.2"][data-q="{qi}"][data-o="{a}"]')
        print('after retry done',await pg.evaluate("__dd.done('3.2')"))
        # position bias of correct answers across all lessons displayed order
        pos=await pg.evaluate("__dd.posStats()"); print('displayed correct position',pos)
        # review
        await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=rev]')
        print('due', await pg.evaluate("__dd.due()"))
        await pg.evaluate("Object.values(__dd.PR.srs).forEach(e=>e.due=0)")
        await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=rev]')
        await pg.screenshot(path=str(OUTD/'b_rev.png'),full_page=True)
        await pg.click('[data-act=rvstart]')
        await pg.locator('[data-act=rvans]').first.click()
        await pg.screenshot(path=str(OUTD/'b_rev_q.png'),full_page=False)
        await pg.click('[data-act=rvnext]')
        print('rev done', await pg.evaluate("__dd.PR.rev.done"))
        # search
        await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=search]')
        await pg.fill('input.srch','bingo')
        print('search hits',await pg.locator('#srchres .lk.srh').count(),'gloss',await pg.locator('#srchres .gl').count())
        await pg.fill('input.srch','tempo')
        print('search tempo',await pg.locator('#srchres .lk.srh').count())
        await pg.screenshot(path=str(OUTD/'b_search.png'),full_page=False)
        # theory short exam all wrong -> srs grows
        await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=exam]')
        await pg.click('[data-act=exstart][data-k=thS]')
        await pg.locator('.nav [data-act=exfin]').first.click(); await pg.locator('.nav [data-act=exfin]').first.click()
        print('srs after blank exam',await pg.evaluate("Object.keys(__dd.PR.srs).length"))
        # mobile
        await pg.set_viewport_size({'width':390,'height':844})
        await pg.evaluate("document.querySelectorAll('.rail details').forEach(d=>d.open=true)"); await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=lesson][data-id="5.2"]')
        await pg.screenshot(path=str(OUTD/'b_mobile_lesson.png'),full_page=False)
        await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=rev]')
        await pg.screenshot(path=str(OUTD/'b_mobile_rev.png'),full_page=True)
        print('ERRS',errs)
        await b.close()
asyncio.run(main())
