"""Dispatch Desk derleyici: src/ altındaki modülleri shell.html'deki /*__ANAHTAR__*/ yer tutuculara yerleştirip
tek dosyalık ../index.html üretir. Sıra önemlidir (bkz. CLAUDE.md, "Yükleme sırası")."""
from pathlib import Path
SRC=Path(__file__).resolve().parent
OUT=SRC.parent/'index.html'
ORDER=[('WORLD','world.js'),('SCEN','scen.js'),('ENGINE','engine.js'),('RULES','rules.js'),('ACAD','academy.js'),('ACAD2','academy2.js'),('Q1','quiz1.js'),('Q2','quiz2.js'),('Q3','quiz3.js'),('EN','en.js'),('QF','quizfix.js'),('GL','glossary.js'),('LX','lessonx.js'),('DIAG','diagrams.js'),('DIAG2','diagrams2.js'),('DIAG3','diagrams3.js'),('ACAD3','academy3.js'),('EXS2','exs2.js'),('L5A','lessons5a.js'),('L5B','lessons5b.js'),('L6','lessons6.js'),('L7','lessons7.js'),('WHY','whyx.js'),('ACAD4','academy4.js'),('PSY','psy.js'),('STUDY','study.js'),('BK','backup.js'),('FLIGHT','flight.js'),('FX','fx.js'),('UI','ui.js'),('OPS','ops.js'),('LIVE','live.js'),('RW','realwx.js'),('NAV','navdata.js'),('HF','hf.js'),('CAPT','capt.js'),('HOME','home.js')]
def build():
    s=(SRC/'shell.html').read_text(encoding='utf-8')
    for k,f in ORDER:
        tag='/*__%s__*/'%k
        assert s.count(tag)==1,'yer tutucu eksik/çift: '+tag
        s=s.replace(tag,(SRC/f).read_text(encoding='utf-8'))
    OUT.write_text(s,encoding='utf-8')
    return len(s)
if __name__=='__main__':
    print(OUT, build())
