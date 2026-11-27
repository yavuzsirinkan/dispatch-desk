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
        for scheme in ['light','dark']:
            pg=await b.new_page(viewport={'width':1400,'height':900},color_scheme=scheme)
            pg.on('pageerror',lambda e: errs.append(str(e)))
            pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and 'Failed to load' not in m.text else None)
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(PAGE)
            await pg.click('[data-act=mode][data-m=acad]'); await pg.evaluate("__dd.aview('full')")
            await pg.screenshot(path=str(OUTD/f'a_home_{scheme}.png'),full_page=False)
            if scheme=='dark':
                for lid in ['5.6','3.2','2.6','9.1']:
                    await pg.evaluate(f"document.querySelector('.rail [data-act=lesson][data-id=\"{lid}\"]').click()")
                    figs=await pg.locator('figure.dgfig').count(); print('lesson',lid,'figs',figs)
                    await pg.locator('figure.dgfig').first.screenshot(path=str(OUTD/f'a_fig_{lid}.png'))
                await pg.close(); continue
            # all lessons render with figures
            ids=await pg.evaluate("[...document.querySelectorAll('.rail [data-act=lesson]')].map(b=>b.dataset.id).filter(Boolean)")
            nf=0
            for lid in ids:
                await pg.evaluate(f"document.querySelector('.rail [data-act=lesson][data-id=\"{lid}\"]').click()"); nf+=await pg.locator('figure.dgfig').count()
            print('lessons',len(ids),'figures',nf)
            for lid in ['1.4','3.6','2.5','8.1','9.3']:
                await pg.evaluate(f"document.querySelector('.rail [data-act=lesson][data-id=\"{lid}\"]').click()")
                for i in range(await pg.locator('figure.dgfig').count()):
                    await pg.locator('figure.dgfig').nth(i).screenshot(path=str(OUTD/f'a_fig_{lid}_{i}.png'))
            await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=prog]'); await pg.screenshot(path=str(OUTD/'a_prog.png'),full_page=True)
            await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=ws]')
            for t in ['taf','fuel','ftl']:
                await pg.click(f'[data-act=wsnew][data-t={t}]')
                fields=await pg.locator('.exf input').count()
                for i in range(fields): await pg.locator('.exf input').nth(i).fill('1')
                await pg.click('[data-act=wschk]')
            await pg.screenshot(path=str(OUTD/'a_ws.png'),full_page=True)
            await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=exam]')
            await pg.click('[data-act=exstart][data-k=thS]')
            for i in range(40):
                await pg.locator('.card.q.exam .opts button').first.click()
                if i==3: await pg.screenshot(path=str(OUTD/'a_exam.png'),full_page=False)
                if i<39: await pg.click('[data-act=exgo] >> text=Sonraki')
            await pg.click('.nav [data-act=exfin]'); await pg.click('.nav [data-act=exfin]')
            print('theory result',await pg.locator('.card.res .big').inner_text())
            await pg.screenshot(path=str(OUTD/'a_exres.png'),full_page=False)
            await pg.click('[data-act=exquit]'); await pg.click('[data-act=exstart][data-k=pr]')
            # answer practical exam correctly using internal answers
            await pg.evaluate("""(()=>{})()""")
            for i in range(10):
                ans=await pg.evaluate(f"__dd.exAns({i})")
                inp=pg.locator('.exf input')
                for j,v in enumerate(ans): await inp.nth(j).fill(v)
                if i<9: await pg.click('[data-act=exgo] >> text=Sonraki')
            await pg.click('.nav [data-act=exfin]'); await pg.click('.nav [data-act=exfin]')
            print('practical result',await pg.locator('.card.res .big').inner_text())
            await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=prog]')
            print('ready', await pg.locator('.rdy.ok').count())
            await pg.set_viewport_size({'width':390,'height':844})
            await pg.evaluate("s=>document.querySelector(s).click()", '.rail [data-act=apage][data-p=ws]'); await pg.screenshot(path=str(OUTD/'a_mobile_ws.png'),full_page=True)
            await pg.close()
        print('ERRS',errs)
        await b.close()
asyncio.run(main())
