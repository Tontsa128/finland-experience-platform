# Weekly Content Manager — maanantain ylläpitorutiini

Tarkoitus: sivusto pysyy ajantasaisena joka viikko ilman, että sinne syntyy
keksittyä tietoa. Tämä on prosessidokumentti nykyisen järjestelmän päälle
(Next.js + Supabase CMS + kuratoitu data repossa). Uutta CMS:ää ei rakenneta.
Kuukausipäivitys (kuun 28. päivä, `docs/events-monthly-update.md`) säilyy
tapahtumien isona päivityksenä; maanantairutiini on sen kevyt viikkotarkistus.

## Perussäännöt

- Tapahtumia, hintoja, aukioloja tai saatavuutta ei keksitä koskaan.
- Jokaisella julkaistulla tapahtumalla on: nimi, alku- ja loppupäivä,
  paikkakunta ja paikka, järjestäjän virallinen lähde (URL), tarkistuspäivä
  ja tila (luonnos / tarkistettu / julkaistu / peruttu / päättynyt).
- Hinta näytetään vain lähteellä ja tarkistuspäivällä, muuten "Tarkista hinta".
- Kuva on joko järjestäjän oma, tapahtumapaikan kuva, paikkakuntakuva tai
  merkitty yleiskuva. Merkintä kertoo aina, mikä kuva on kyseessä.
  Aitoa kohdekuvaa ei korvata satunnaisella kuvalla.
- Palveluntarjoajien sähköposteja ei julkaista eikä yrityksiin oteta
  yhteyttä ilman Tonin erillistä pyyntöä. Varaus tapahtuu tarjoajan sivulla.

## Julkaisutasot

| Taso | Merkitys | Esimerkki |
| --- | --- | --- |
| Vihreä | Lähteestä vahvistettu pieni muutos, voidaan julkaista | Päättyneen tapahtuman piilotus (automaattinen), korjattu linkki |
| Keltainen | Uusi kohde, artikkeli tai suurempi muutos, odottaa Tonin hyväksyntää | Uusi blogiartikkeli, uusi alueosio |
| Punainen | Ristiriitainen tai epävarma tieto, ei julkaista | Hinta ilman lähdettä, epäselvä tapahtuma, väärä kuva |

## Maanantain tarkistuslista (n. 30–60 min)

1. **Tapahtumat**: päättyneet piiloutuvat automaattisesti; tarkista silti
   seuraavien 14 päivän tapahtumien lähteet, peruutukset ja muutokset.
   Uudet tapahtumat lisätään vain virallisesta lähteestä.
2. **Hinnat ja aukiolot**: tarkista etusivulla ja majoituksissa näkyvät
   hinnat; vanhentunut hinta piilotetaan ("Tarkista hinta"), ei arvata.
3. **Linkit**: varaus- ja lähdelinkit auki; rikkinäinen linkki korjataan
   tai kohde piilotetaan, kunnes toimiva lähde löytyy.
4. **Kuvat**: uudet kortit — onko kuva kohteen oma, paikan, paikkakunnan
   vai yleiskuva, ja lukeeko merkintä oikein? Sama kuva eri tapahtumissa
   on sallittu vain paikkakuntakuvana merkittynä.
5. **Kielet FI/EN/ES/DE**: uudet tekstit kaikilla kielillä; espanja
   espanjalaiselle matkailijalle, saksan matkailuterminologia, paikkojen
   viralliset nimet säilyvät ja merkitys selitetään.
6. **Etusivu**: kausiteema, "Tällä viikolla" -tapahtumat ja nostot
   vastaavat ajankohtaa ja toisiaan jokaisessa kielessä.
7. **Reitit ja caravaani**: lautta- ja kausitiedot; kauden ulkopuolella
   oleva palvelu merkitään kausitiedoksi, ei poisteta äänettömästi.
8. **SEO ja tekniikka**: sitemap, rikkinäiset sisäiset linkit,
   `/api/health`, virheenseurannan havainnot.

## Maanantairaportin pohja

```
FINLAND EXPERIENCE — Maanantairaportti <päivämäärä>
Uusia sisältöehdotuksia: <n>   Päivitettävää tietoa: <n>
Tarkistettavia virheitä: <n>   Kieliversiot tarkistettu: FI/EN/ES/DE

Vihreä (julkaistu): ...
Keltainen (odottaa hyväksyntää): ...
Punainen (ei julkaista, syy): ...
Avoimet asiat Tonille: ...
```

Luvut ovat todellisia tarkistuksen tuloksia, eivät esimerkkejä.

## Vastuut ja rytmi

- Automaatio (Muse-ajastus) voi kerätä ehdotukset ja raportin maanantaina
  aamulla, mutta julkaisu tuotantoon vaatii Tonin hyväksynnän
  (push-hyväksyntäkortti). Keltaiset ja punaiset kohdat eivät julkaistu
  automaattisesti.
- Kuun 28. päivän tapahtumapäivitys on edelleen pääpäivitys; maanantai
  vain varmistaa, ettei välissä vanhene mikään näkyvä.
