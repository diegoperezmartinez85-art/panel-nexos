# Copa Nexos: código fuente
- `onlinecup.src.html` es el juego sin comprimir; `cup_*.js` son los módulos que se insertan con `inline.py`.
- `release.sh X.Y.Z BUILD` sube la versión, inserta los módulos y genera `../onlinecup.html` comprimido (terser + csso; `npm i terser csso` en /tmp/mini).
- Editar siempre acá, nunca `../onlinecup.html` directamente.
