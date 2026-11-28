import asyncio,sys,json,datetime,re
from playwright.async_api import async_playwright
import os
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
PAGE=(ROOT/'index.html').as_uri()
OUTD=Path(os.environ.get('DD_OUT','/tmp/dd-test')); OUTD.mkdir(parents=True,exist_ok=True)
CHROME=os.environ.get('CHROME','/usr/bin/google-chrome')
LAUNCH=dict(executable_path=CHROME,args=['--no-sandbox']) if os.path.exists(CHROME) else dict(args=['--no-sandbox'])
SEED=int(sys.argv[1]); TAG=sys.argv[2]; CAPT=sys.argv[3] if len(sys.argv)>3 else 'A'
now=datetime.datetime.utcnow()
D=now.day; H=now.hour
def taf(k,bad=False):
    a=f"{D:02d}{H:02d}"; e=(now+datetime.timedelta(hours=30)); b=f"{e.day:02d}{e.hour:02d}"
    t1=(now+datetime.timedelta(hours=1)); t2=(now+datetime.timedelta(hours=6))
    tempo=f" TEMPO {t1.day:02d}{t1.hour:02d}/{t2.day:02d}{t2.hour:02d} 3000 BR BKN006" if bad else ""
    return f"TAF {k} {D:02d}{H:02d}00Z {a}/{b} 24010KT 9999 SCT025{tempo}"
def met(k): return {"icaoId":k,"name":k,"obsTime":int(now.timestamp())-600,"rawOb":f"METAR {k} {D:02d}{H:02d}20Z 24008KT 9999 FEW030 08/03 Q1018 NOSIG","fltCat":"VFR","temp":8,"dewp":3,"altim":1018,"wdir":240,"wspd":8}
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
        async def h(route):
            u=route.request.url; ids=re.search(r'ids=([^&]+)',u).group(1).replace('%2C',',').split(',')
            body=[met(k) for k in ids] if '/metar' in u else [{"icaoId":k,"issueTime":now.isoformat()+"Z","rawTAF":taf(k,bad=(i%3==1))} for i,k in enumerate(ids)]
            await route.fulfill(status=200,content_type='application/json',body=json.dumps(body),headers={'Access-Control-Allow-Origin':'*'})
        await pg.route('https://dispatch-hava.yavuzselimsirinkan.workers.dev/**',h)
        await pg.click('[data-act=mode][data-m=base]'); await pg.click('[data-act=rwstart]'); await pg.wait_for_timeout(1500)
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
        print('HF',await pg.evaluate("JSON.stringify(__dd.SC.hf||null)"))
        if await pg.evaluate("!!__dd.S.lmcKg"):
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
        await pg.click('[data-act=go][data-i="10"]'); await pg.screenshot(path=str(OUTD/f'{TAG}_deb.png'),full_page=True)
        await pg.click('[data-act=finish]'); await pg.wait_for_timeout(300); await pg.screenshot(path=str(OUTD/f'{TAG}_base.png'))
        print('ERR',errs)
        await b.close()
asyncio.run(main())
