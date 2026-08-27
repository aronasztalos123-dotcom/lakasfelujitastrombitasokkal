# tools/

Építő- és ellenőrző szkriptek. Egyik sem fut a build részeként.

| fájl | mit csinál |
|---|---|
| `build_galeria.py` | `data/galeria.ts` generálása a benne lévő leképezésből. A lemezhez validál: hiányzó fájlból vagy rossz kategóriából nem generál. **A galéria feliratait itt kell szerkeszteni, nem a `.ts`-ben.** |
| `galeria-forrasok.json` | fájlnév → eredeti webnode-URL. Ebből lehet bármelyik képet újratölteni teljes felbontásban. |
| `resize_photos.py` | az eredetiket 1600 px hosszabb élre zsugorítja, és 720 px-es változatot tesz a `public/munkak/thumb/` alá a rácsnak. Idempotens. |
| `shots.mjs` | minden oldal, két nézetben: állapotkód, konzolhiba, vízszintes túlcsordulás 8 szélességen, 44 px alatti érintőfelületek. |
| `scroll-shots.mjs` | képernyőképek görgetve. A `fullPage` képernyőkép nem indítja el a `whileInView` felfedéseket, ezért az oldal alsó kétharmada üresen jönne vissza. |
| `calc-check.mjs` | végigvisz egy forgatókönyvet az árkalkulátoron, és összeveti a kézzel számolt összeggel. |
| `countup-check.mjs` | a hero számlálója tényleg elindul-e — mobilon egyszer már nem indult el. |
| `labelcheck.mjs` | a jelölőnégyzetek köré írt `<label>`-ek magassága (a nyers `input` 16 px, a címke a valódi érintőfelület). |

Futtatás:

```bash
python tools/build_galeria.py
python tools/resize_photos.py

npm run build && npm run start -- -p 3117
BASE=http://localhost:3117 node tools/shots.mjs
node tools/calc-check.mjs
```
