import asyncio,sys,json
from playwright.async_api import async_playwright
import os
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
PAGE=(ROOT/'index.html').as_uri()
OUTD=Path(os.environ.get('DD_OUT','/tmp/dd-test')); OUTD.mkdir(parents=True,exist_ok=True)
CHROME=os.environ.get('CHROME','/usr/bin/google-chrome')
LAUNCH=dict(executable_path=CHROME,args=['--no-sandbox']) if os.path.exists(CHROME) else dict(args=['--no-sandbox'])
SEED=int(sys.argv[1]); TAG=sys.argv[2]; CAPT=sys.argv[3] if len(sys.argv)>3 else 'A'
async def wfs(pg,sel,timeout=40000):
    """sel görünene kadar bekler; arada gelen ACARS taleplerini doğru taslakla yanıtlar."""
    t=0
    while t<timeout:
        if (await pg.evaluate(sel[3:])) if sel.startswith('js:') else (await pg.query_selector(sel)): return
        b=await pg.evaluate("__dd.acBest&&__dd.acBest()")
        if b:
            await pg.wait_for_timeout(200); await pg.click(f'[data-act=acx][data-k={b}]'); print('ACARS',b)
        await pg.wait_for_timeout(250); t+=250
    raise Exception('timeout '+sel)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**LAUNCH)
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and 'Failed to load' not in m.text else None)
        await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
        await pg.goto(PAGE)
        await pg.evaluate(f"__dd.start({{kind:'random',seed:{SEED},base:'LTFM',date:'2026-11-26T00:00:00Z'}})" if SEED else "__dd.start({kind:'tutorial'})")
        sc=json.loads(await pg.evaluate("JSON.stringify({f:__dd.SC.flight,d:__dd.SC.dest,t:__dd.SC.iro.type,two:__dd.SC.two,n:__dd.SC.notams.map(n=>[n.id,n.rel])})"))
        print('MISSION',sc['f'],sc['d'],sc['t'],'two',sc.get('two'))
        await pg.click('[data-act=brief]'); await pg.click('[data-act=quiz][data-k=mel][data-i="1"]')
        await pg.click('[data-act=go][data-i="3"]')
        for nid,rel in sc['n']: await pg.click(f'[data-act=notam][data-id="{nid}"][data-v={"y" if rel else "n"}]')
        await pg.click('[data-act=notamlock]')
        ref=json.loads(await pg.evaluate("JSON.stringify(__dd.refState())"))
        print('REF',ref['route'],ref['fl'],ref['alt'],ref.get('alt2'),ref['cargoExtra'])
        await pg.click('[data-act=go][data-i="4"]'); await pg.click(f'[data-act=route][data-r={ref["route"]}]'); await pg.click(f'[data-act=fl][data-f="{ref["fl"]}"]')
        await pg.click('[data-act=go][data-i="5"]'); await pg.click(f'[data-act=alt][data-k={ref["alt"]}]')
        if ref.get('alt2'): await pg.click(f'[data-act=alt2][data-k={ref["alt2"]}]')
        await pg.click('[data-act=altshow]'); await pg.screenshot(path=str(OUTD/f'{TAG}_alt.png'),full_page=True)
        await pg.click('[data-act=go][data-i="7"]'); await pg.fill('[data-in=cargo]',str(max(0,int(ref['cargoExtra'])-300)))
        await pg.click('[data-act=go][data-i="6"]')
        vals=await pg.evaluate("(()=>{const p=__dd.computePlan();return [p.taxiReq,p.contReq,p.frfReq,p.extraRef]})()")
        for k,v in zip(['taxi','cont','frf','extra'],vals): await pg.fill(f'[data-in=fuel][data-k={k}]',str(v))
        k=await pg.evaluate("__dd.SC.ops?__dd.SC.ops.kind:null")
        if k:
            st={'ctot':4,'fdp':8,'tank':6}[k]
            await pg.click(f'[data-act=go][data-i="{st}"]'); await pg.click('.opsc [data-act=opsc][data-k=acc], .opsc [data-act=opsc][data-k=ask], .opsc [data-act=opsc][data-k=no]'); print('ops',k,await pg.evaluate("JSON.stringify(__dd.S.opsC)"))
        await pg.click('[data-act=go][data-i="8"]'); await pg.wait_for_timeout(800)
        hf=await pg.evaluate("JSON.stringify(__dd.SC.hf||null)"); print('HF',hf); FELL=len(sys.argv)>4 and sys.argv[4]=='fell'; H=json.loads(hf) if hf!='null' else {}
        if FELL and H.get('k')=='alt':
            await pg.click('#mbox [data-act=close]') if await pg.query_selector('#modal.open') else None
            await pg.click('[data-act=go][data-i="5"]'); await pg.click(f'[data-act=alt][data-k={H["icao"]}]')
        if FELL and H.get('k')=='auto':
            await pg.click('[data-act=go][data-i="6"]'); await pg.click('[data-act=hfapply]')
        if FELL and H.get('k')=='press':
            await pg.click('[data-act=go][data-i="6"]'); await pg.fill('[data-in=fuel][data-k=extra]','0')
        if FELL and H.get('k') in ('alt','auto','press'): await pg.click('[data-act=go][data-i="8"]'); await pg.wait_for_timeout(500)
        if FELL and H.get('k')=='lmc' and await pg.query_selector('#modal.open'): await pg.click('#mbox [data-act=close]')
        if not FELL and await pg.evaluate("!!__dd.S.lmcKg"):
            await pg.click('#mbox [data-act=close]'); await pg.click('[data-act=go][data-i="7"]')
            ul=await pg.evaluate("__dd.computePlan().underload")
            if ul<0:
                cg=await pg.evaluate("+__dd.S.cargoExtra||0"); await pg.fill('[data-in=cargo]',str(max(0,int(cg+ul-100))))
            await pg.click('[data-act=go][data-i="6"]')
            vals=await pg.evaluate("(()=>{const p=__dd.computePlan();return [p.taxiReq,p.contReq,p.frfReq,p.extraRef]})()")
            for k,v in zip(['taxi','cont','frf','extra'],vals): await pg.fill(f'[data-in=fuel][data-k={k}]',str(v))
            await pg.click('[data-act=go][data-i="8"]'); await pg.wait_for_timeout(500)
        for i in range(7): await pg.check(f'[data-in=chk][data-k="{i}"]')
        await pg.click('[data-act=sign]'); await pg.wait_for_timeout(1400)
        await pg.click('[data-act=present]'); await pg.wait_for_timeout(3800)
        if await pg.query_selector('#mbox [data-act=cdx]'):
            await pg.screenshot(path=str(OUTD/f'{TAG}_cd.png')); cq=json.loads(await pg.evaluate("JSON.stringify(__dd.cdq())")); k2=await pg.evaluate('__dd.cdBest()') if CAPT=='A' else ('comply' if cq['k']=='unsafe' else 'cost'); print('CD',cq['k'],cq.get('j'),k2); await pg.click(f'#mbox [data-act=cdx][data-k={k2}]'); await pg.wait_for_timeout(1800)
        if await pg.query_selector('#mbox [data-act=capt]'):
            await pg.screenshot(path=str(OUTD/f'{TAG}_capt.png')); print('CAPT dialog'); await pg.click(f'#mbox [data-act=capt][data-k={CAPT}]'); await pg.wait_for_timeout(1800)
        print('released',await pg.evaluate("__dd.S.released"),'rejects',await pg.evaluate("__dd.S.rejects"))
        if not await pg.evaluate("__dd.S.released"):
            print('REJ',await pg.evaluate("JSON.stringify(__dd.S.lastReject.map(x=>x.title))"))
            if await pg.query_selector('#modal.open'): await pg.click('#mbox [data-act=close]')
            await pg.screenshot(path=str(OUTD/f'{TAG}_rej.png'),full_page=True)
            await pg.click('[data-act=go][data-i="5"]'); await pg.click(f'[data-act=alt][data-k={ref["alt"]}]')
            await pg.click('[data-act=go][data-i="7"]'); ul=await pg.evaluate("__dd.computePlan().underload")
            if ul<0:
                cg=await pg.evaluate("+__dd.S.cargoExtra||0"); await pg.fill('[data-in=cargo]',str(max(0,int(cg+ul-100))))
            await pg.click('[data-act=go][data-i="6"]')
            vals=await pg.evaluate("(()=>{const p=__dd.computePlan();return [p.taxiReq,p.contReq,p.frfReq,p.extraRef]})()")
            for k,v in zip(['taxi','cont','frf','extra'],vals): await pg.fill(f'[data-in=fuel][data-k={k}]',str(v))
            await pg.click('[data-act=go][data-i="8"]'); await pg.wait_for_timeout(400)
            await pg.click('[data-act=sign]'); await pg.wait_for_timeout(1400); await pg.click('[data-act=present]'); await pg.wait_for_timeout(3800)
            if await pg.query_selector('#mbox [data-act=cdx]'):
                await pg.screenshot(path=str(OUTD/f'{TAG}_cd.png')); cq=json.loads(await pg.evaluate("JSON.stringify(__dd.cdq())")); k2=await pg.evaluate('__dd.cdBest()') if CAPT=='A' else ('comply' if cq['k']=='unsafe' else 'cost'); print('CD',cq['k'],cq.get('j'),k2); await pg.click(f'#mbox [data-act=cdx][data-k={k2}]'); await pg.wait_for_timeout(1800)
            if await pg.query_selector('#mbox [data-act=capt]'): await pg.click(f'#mbox [data-act=capt][data-k={CAPT}]'); await pg.wait_for_timeout(1800)
            print('released2',await pg.evaluate("__dd.S.released"))
            if not await pg.evaluate("__dd.S.released"):
                print(await pg.evaluate("JSON.stringify(__dd.S.lastReject)")); await b.close(); return
        await pg.click('[data-act=startflight]')
        await pg.click('[data-act=ffspd][data-v="300"]'); await pg.click('[data-act=ffplay]')
        if sc['t']=='lvp':
            await wfs(pg,'[data-act=d1]'); await pg.click('[data-act=d1][data-k=a]')
            await wfs(pg,'[data-act=d2alt]')
            alts=json.loads(await pg.evaluate("JSON.stringify(__dd.SC.alts.map(k=>{const e=__dd.inflight(k);return [k,e.ok,e.margin,__dd.divFuel(k)]}))"))
            good=sorted([a for a in alts if a[1]],key=lambda a:-a[2]); pick=good[0]
            await pg.click(f'[data-act=d2alt][data-k={pick[0]}]'); frf=await pg.evaluate("__dd.S.P.f.frf"); await pg.fill('[data-in=bingo]',str(pick[3]+frf))
            await pg.click('[data-act=d2ok]'); await wfs(pg,'[data-act=d3]'); await pg.click('[data-act=d3][data-k=hold]')
        else:
            await wfs(pg,'[data-act=emsel]'); await pg.wait_for_timeout(300)
            await pg.screenshot(path=str(OUTD/f'{TAG}_em.png'),full_page=True)
            C=json.loads(await pg.evaluate("JSON.stringify(__dd.emc().map(c=>[c.k,c.ok,c.min]))")); print('EMC',C)
            ok=sorted([c for c in C if c[1]],key=lambda c:c[2]); await pg.click(f'[data-act=emsel][data-k={ok[0][0]}]'); await pg.click('[data-act=emok]')
            await pg.wait_for_selector('[data-act=cook]',timeout=10000)
            for el in await pg.query_selector_all('[data-in=co]'):
                k=await el.get_attribute('data-k')
                if k not in ('pa','sq','climb','mask'): await el.check()
            await pg.screenshot(path=str(OUTD/f'{TAG}_co.png'),full_page=True)
            await pg.click('[data-act=cook]')
        await wfs(pg,'js:__dd.S.ff.end===true',60000)
        await pg.screenshot(path=str(OUTD/f'{TAG}_end.png'),full_page=True)
        print('OUT',await pg.evaluate("(()=>{const o=__dd.ffOutcome();return o.land+' '+o.status+' '+o.landFuel})()"),await pg.evaluate("JSON.stringify(__dd.ffScore().I.map(i=>i.t+':'+i.p+'/'+i.max))"))
        await pg.click('[data-act=go][data-i="10"]'); await pg.screenshot(path=str(OUTD/f'{TAG}_deb.png'),full_page=True); print('HFR',await pg.evaluate("JSON.stringify([__dd.S.hfR,__dd.S.lmcChk])"))
        await pg.click('[data-act=finish]'); await pg.wait_for_timeout(300); await pg.screenshot(path=str(OUTD/f'{TAG}_base.png'))
        print('ERR',errs)
        await b.close()
asyncio.run(main())
