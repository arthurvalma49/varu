# Teekaart

Plaan: teeme äpi kõigepealt oma klassikaaslastega täpseks ja laiendame alles siis. Päriselus tuleb välja asju, mida me praegu ei tea, ja neid on lihtsam leida ja parandada väikese grupiga.

Kõige hullem asi, mida Varu teha saab, on öelda "võid puududa", kui tegelikult ei või. Seega enne uusi funktsioone: numbrid peavad klappima.

Kõik lahtised asjad on GitHubi Issue'des (`gh issue list`), jagatud faaside (milestone) ja siltide järgi.

## Faas 0: äpp töötab (tehtud)

- Täna vaade, Lisa, Ajalugu, Seaded, Varukoopia, jagamiskood.
- EduPage'i import (RAM-il staatiline koopia), käsitsi seadistus teistele.
- Topelttunnid, ärajäävad tunnid, iseõpe, kellaajad.
- Live: https://varu-amber.vercel.app

## Faas 1: klassikaaslased (praegu)

Eesmärk: Varu numbrid klapivad päriseluga meie klassikaaslastel.

1. **Kinnita reegel.** Leia päris RAM hindamisjuhend (p 3.1) või küsi õppealajuhatajalt. Vaata Issue'd sildiga `reegel`.
2. **Võrdle Stuudiumiga.** 3 kuni 5 klassikaaslast: pane nende päris puudumised Varusse ja võrdle Stuudiumi või õpetaja numbritega. Iga erinevus on uus Issue.
3. **Beeta.** Link umbes 10 klassikaaslasele kaheks nädalaks. Pärast küsi igaühelt: mis ajas segadusse, kas mõni number oli vale?
4. **Paranda**, mis välja tuli. Iga parandatud reegel või erijuhtum saab testi `src/core`-i, et see enam vaikselt katki ei läheks.

Valmis, kui: kõigil beeta inimestel klapivad numbrid Stuudiumiga ja kahe nädala jooksul ei öelnud Varu kellelegi valesti "võid puududa".

## Faas 2: kogu RAM

- Teised klassid ja aastad (oma tunniplaanid, rühmad, valikained).
- Tunniplaani uuendamine iga perioodi alguses ilma käsitsi tööta.

## Faas 3: teised koolid

- Kooli eelseaded oma reeglite ja vaheaegadega (erakoolidel võivad olla omad).
- Alles siis, kui RAM-i numbrid on tõestatult õiged.

## Hiljem

- Meeldetuletus eelmisel õhtul (web push).
- Päris äpp telefoni (Expo või Capacitor, kasutab sama `src/core`).

## Kuidas erijuhtumeid koguda

Iga kord, kui keegi ütleb "aga mis siis, kui...", tee kohe Issue. Ära jäta meelde ega vestlusse. Sildid:

| Silt | Millal |
|---|---|
| `reegel` | Küsimus kooli reegli kohta (mis loeb puudumiseks, kuidas arvutatakse) |
| `eriolukord` | Päriselu juhtum, mida äpp ei arvesta |
| `viga` | Äpp teeb midagi valesti |
| `idee` | Uus asi või parandus |
| `beeta` | Testimine klassikaaslastega |
| `hooldus` | Korduv töö (nt uue perioodi tunniplaan) |

Hea Issue ütleb: mis juhtus, kellega (klass, aine, kuupäev), mida äpp näitas ja mis oleks pidanud olema.
