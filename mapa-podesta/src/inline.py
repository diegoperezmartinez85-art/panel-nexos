# Inserta los módulos src/cup_*.js en src/onlinecup.src.html
import os
D=os.path.dirname(os.path.abspath(__file__));p=os.path.join(D,'onlinecup.src.html');s=open(p).read()
M=[('cup_eng.js','/* NX Engage'),('cup_gk.js','/* NX Arquero vivo'),('cup_play.js','/* NX Play'),('cup_career.js','/* NX Modo Carrera'),('cup_movie.js','/* NX Gol de película'),('cup_shop.js','/* NX Tienda y Leyenda'),('cup_fx.js','/* NX FX'),('cup_pwa.js','/* Copa Nexos: instalable')]
for f,m in M:
    src=open(os.path.join(D,f)).read();i=s.index(m);j=s.index('</script>',i);s=s[:i]+src.rstrip()+'\n'+s[j:]
open(p,'w').write(s)
