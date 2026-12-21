# Tapahtumien kuukausipäivitys

Tapahtumadata: `src/lib/varsinaissuomi-events.ts` (Varsinais-Suomi paikkakunnittain).

Joka kuun lopussa:
1. Poista tapahtumat, joiden päättymispäivä on mennyt.
2. Käy läpi viralliset tapahtumakalenterit ja järjestäjät paikkakunnittain
   (Turku, Salo, Naantali, Kaarina, Raisio, Lieto, Paimio, Parainen,
   Kemiönsaari, Uusikaupunki, Loimaa, Somero, Mynämäki, Taivassalo, Vehmaa,
   Masku, Nousiainen, Kustavi ym.).
3. Lisää vain tapahtumat, joilla on vahvistettu päivämäärä, paikka ja
   järjestäjän linkki. Älä keksi tapahtumia tai päivämääriä.
4. Täytä otsikko ja kuvaus kaikilla neljällä kielellä (FI/EN/ES/DE).
5. Kuva: tapahtuman oma tai järjestäjän/paikan kuva; muuten merkitty
   kategorian yleiskuva (event-images.ts).
6. Aja lint, typecheck, testit ja build, tee PR, mergeä ja varmista
   tuotanto Vercelissä ja Netlifyssä kaikilla kielillä.
