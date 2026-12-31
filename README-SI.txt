GREXXX.DJ – REZERVACIJSKI SISTEM (zahteva potrditev)

KAJ JE VKLJUČENO
- Javni koledar prostih in zasedenih datumov.
- Obiskovalec izbere datum in odda zahtevo.
- Zahteva dobi status PENDING (čaka na tvojo potrditev).
- Čakajoče in potrjene rezervacije zasedejo datum, da ne pride do dvojnih zahtev.
- Skrbnik se prijavi na /admin.html, pregleda zahteve in jih potrdi ali zavrne.
- Skrbnik lahko ročno blokira in odblokira datume.
- Po zavrnitvi zahteve se datum sprosti.
- Podatki se shranjujejo v Cloudflare D1; ne samo v brskalniku.

POMEMBNO – TO ŠE NI AKTIVIRANO NA TVOJI JAVNI STRANI
Tvoj obstoječi Cloudflare Pages projekt je bil ustvarjen z Direct Upload. Nadzorna plošča ne zna z drag-and-drop objaviti mape /functions. Za strežniške funkcije moraš uporabiti Wrangler CLI ali preklopiti na Git integracijo. Ta paket je pripravljen za objavo z Wrangler CLI. Uradna navodila: https://developers.cloudflare.com/pages/functions/get-started/ in https://developers.cloudflare.com/pages/functions/bindings/

PRIPRAVA (enkratna nastavitev)
1. Namesti Node.js LTS: https://nodejs.org/
2. Razširi ZIP na računalniku.
3. Odpri terminal v razširjeni mapi projekta.
4. Zaženi: npm install
5. Prijavi Cloudflare račun: npx wrangler login
6. Ustvari bazo: npx wrangler d1 create grexxdj-bookings
7. Cloudflare izpiše database_id. Vpiši ga namesto PASTE_YOUR_D1_DATABASE_ID_HERE v wrangler.toml.
8. Ustvari skrivni administratorski ključ (najmanj 32 naključnih znakov) v upravljalniku gesel.
9. Nastavi skrivnost: npx wrangler pages secret put ADMIN_TOKEN --project-name grexxxdj
   Ob pozivu prilepi skrivni ključ. Ne pošiljaj ga po e-pošti ali v klepetu.
10. Ustvari tabele: npx wrangler d1 migrations apply grexxdj-bookings --remote
11. Objavi: npx wrangler pages deploy public --project-name grexxxdj

Po objavi odpri:
- Javna stran: https://grexxxdj.pages.dev/
- Skrbniški del: https://grexxxdj.pages.dev/admin.html

V SKRBNIŠKI DEL se prijaviš z ADMIN_TOKEN, ki si ga nastavil kot Cloudflare secret.
Ključ se shrani samo v sessionStorage trenutnega zavihka in se ob odjavi odstrani.

PRAVILA REZERVACIJ
- En aktivni (pending ali confirmed) dogodek na koledarski datum.
- Čakajoča zahteva datum začasno skrije kot zaseden.
- Potrditev spremeni pending v confirmed.
- Zavrnitev spremeni pending v rejected in datum ponovno sprosti.
- Ročno blokirani datumi niso na voljo.

OBVESTILA
Ta začetna različica ne pošilja samodejnih e-poštnih obvestil. Nove zahteve vidiš v /admin.html. E-poštno obveščanje se lahko doda pozneje z ločeno e-poštno storitvijo.

ZASEBNOST
Obrazec zbira ime, telefon, e-pošto in podatke o dogodku. Pred javnim zagonom dodaj povezavo do svoje politike zasebnosti in preveri ustreznost obvestila o obdelavi osebnih podatkov (GDPR). Omeji dostop do /admin.html in ne deli administratorskega ključa.

VARNOST / OPERATIVNO
- D1 unique partial index prepreči več kot eno aktivno rezervacijo na datum.
- Javni koledar razkrije samo zasedene datume, ne osebnih podatkov.
- Pred javnim zagonom dodaj Cloudflare Turnstile ali drugo zaščito proti neželeni pošti.
- Če želiš več kot en dogodek na dan, mora biti logika razpoložljivosti nadgrajena na preverjanje časovnih prekrivanj.
