# Reeglid

Kõik, mida Varu arvutus eeldab, ühes kohas. Staatus: **kinnitatud** (dokument või kool), **õpilaselt** (meie enda teada, dokumendis pole), **oletus**, **lahtine**.

Dokument: [RAM hindamisjuhend 2026/27](https://ramkool.edu.ee/wp-content/uploads/2026/11/31.08.2026-kinnitatud-hindamisjuhend.pdf) (kinnitatud 31.08.2026).

## RAM

| Reegel | Allikas | Staatus | Kuidas Varu arvestab |
|---|---|---|---|
| 25% või rohkem puudutud tunde = MH | p 3.1 | kinnitatud | `src/core/schools.ts`, `maxAllowed` |
| Põhjusega puudumised loevad samuti, põhjused vaatab pedagoogiline nõukogu pärast | p 3.1 | kinnitatud | iga puudumine loeb |
| Stuudiumis on puudumine P. H, K, T, MH ei ole puudumine | tähised | kinnitatud | `src/core/importer.ts` |
| V ja P koos (vabastatud ja kohal pole) | tähised | lahtine, kas loeb 25% sisse | loeb, et olla ettevaatlik |
| Üle 10 minuti hilinemine on puudumine | H on "kuni 10 minutit"; Arthur, dets 2026 | õpilaselt | vihje Lisa lehel |
| 25% reegel kehtib ka Vaikuse Toale (Stuudiumis Tööõpetus) | Arthur, dets 2026 | õpilaselt | loeb 9.b näidises |
| Vaikuse tuba lõpeb II perioodiga | David, #20 | õpilaselt | eeldatud tunniplaanis seda pole |
| 1 nädalatund: hinne aasta lõpus; 2: jaanuaris ja juunis; 3+: iga 3 kuu tagant, 9. klassis jaanuaris ja mais | p 2.3 | kinnitatud | üks poolaasta aken; muusika on "vähem tähtis" (#17, #21) |
| Gümnaasiumis hinne kursuse kaupa (35 tundi) | p 2.4 | kinnitatud | ei arvesta veel (#22) |
| I poolaasta lõpp on 25.01.2027 | meie arvutus | oletus (#15) | `src/core/templates.ts`, `setup.ts` |
| III perioodi tunniplaan on sama mis II | kuni uus avaldatakse | oletus (#6) | hoiatus Täna vaates |
| Iseõpe loeb tunniks ja kohalolekuks | algne arvutus | oletus (#2) | loeb koguarvu sisse |
| Ärajäänud tund ei loe koguarvu sisse | meie otsus | oletus (#2) | "Tund jääb ära" |
