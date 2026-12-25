# Collezioni e caratteri

Il file JSON della prima collezione riprende i 100 caratteri e le dieci famiglie del PDF `100_caratteri_cinesi_radicali_e_significati.pdf`, revisione 1. I significati sono materiale di partenza da rivedere per il gioco.

Ogni collezione ha identificativo stabile, titolo, versione dello schema e famiglie didattiche. Le voci puntano a una famiglia tramite ID e hanno un ID derivato dal punto di codice. Il primo import conserva più significati in un elenco. Per il Memory si aggiunge una singola etichetta italiana breve e non ambigua per il mazzo attivo. I contenuti sono UTF-8 e si validano alla build con JSON Schema 2020-12 e Ajv. Una collezione aggiuntiva va nella stessa cartella, con ID univoco. Si carica tramite un catalogo generato dai file.

## Revisione linguistica

- Separare famiglia didattica, componenti effettivamente visibili e radicale di dizionario. La famiglia del PDF comprende casi da rivedere. In particolare, 爱 nella famiglia 心 è un'associazione di significato e la forma semplificata non contiene 心.
- Usare [Unihan, UAX #38](https://www.unicode.org/standard/reports/tr38/) e i valori `kRSUnicode` per il radicale di dizionario. Registrare versione, fonti ed eventuali classificazioni alternative. Una forma come 氵 va spiegata insieme alla forma base 水.
- Segnalare le voci con glosse identiche o troppo vicine e rivedere le glosse fuorvianti fuori contesto, per esempio 明, 本, 奶 e 英. Aggiungere esempi che aiutino a capire quando si usa ciascun significato.
- Introdurre domande sui radicali solo per esempi validati con indicazione esplicita del componente e della posizione. Se in futuro servono dati sui tratti, valutare Hanzi Writer e la licenza dei dati prima di incorporarli.

Gli ID non cambiano al cambiare delle traduzioni. Usare iterazione per punto di codice a partire da Unicode e `Intl.Segmenter` quando occorre segmentare stringhe in grafemi. Evitare indici basati sulle unità UTF-16. Marcare i caratteri in pagina con `lang="zh-Hans"`.
