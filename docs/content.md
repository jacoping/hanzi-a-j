# Collezioni e caratteri

Il file JSON della prima collezione riprende i 100 caratteri e le dieci famiglie del PDF `100_caratteri_cinesi_radicali_e_significati.pdf`, revisione 1. I significati sono materiale di partenza da rivedere per il gioco.

Ogni collezione ha identificativo stabile, titolo, versione dello schema e famiglie didattiche. Le voci puntano a una famiglia tramite ID e hanno un ID derivato dal punto di codice. Il primo import conserva più significati in un elenco. Per il Memory si aggiunge una singola etichetta italiana breve e non ambigua per il mazzo attivo. I contenuti sono UTF-8 e si validano alla build con JSON Schema 2020-12 e Ajv. Una collezione aggiuntiva va nella stessa cartella, con ID univoco. Si carica tramite un catalogo generato dai file.

## Revisione linguistica

- Separare famiglia didattica, componenti effettivamente visibili e radicale di dizionario. La famiglia del PDF comprende casi da rivedere. In particolare, 爱 nella famiglia 心 è un'associazione di significato e la forma semplificata non contiene 心.
- Usare [Unihan, UAX #38](https://www.unicode.org/standard/reports/tr38/) e i valori `kRSUnicode` per il radicale di dizionario. Registrare versione, fonti ed eventuali classificazioni alternative. Una forma come 氵 va spiegata insieme alla forma base 水.
- Segnalare le voci con glosse identiche o troppo vicine e rivedere le glosse fuorvianti fuori contesto, per esempio 明, 本, 奶 e 英. Aggiungere esempi che aiutino a capire quando si usa ciascun significato.
- Introdurre domande sui radicali solo per esempi validati con indicazione esplicita del componente e della posizione.

Gli ID non cambiano al cambiare delle traduzioni. Usare iterazione per punto di codice a partire da Unicode e `Intl.Segmenter` quando occorre segmentare stringhe in grafemi. Evitare indici basati sulle unità UTF-16. Marcare i caratteri in pagina con `lang="zh-Hans"`.

## Revisione didattica HM-09

Per ciascuna delle 100 voci il campo `label` indica una sola associazione per il gioco. I significati importati in `meanings` restano materiale di lavoro, con le quattro spiegazioni grammaticali sostituite da esempi o usi. ID, caratteri e famiglie restano invariati.

La revisione confronta i significati con [CC-CEDICT](https://www.mdbg.net/chinese/dictionary?page=cedict), consultato tramite [cedict 1.45.0](https://www.npmjs.com/package/cedict/v/1.45.0) ([licenza dei dati](https://creativecommons.org/licenses/by-sa/3.0/)). Le formulazioni italiane sono scelte didattiche. Per esempio 本 richiama l’origine, 英 la lingua inglese, 奶 il latte e 明 la luminosità. 呢 si impara attraverso 你呢？ («E tu?»), 吗 attraverso una domanda a cui si può rispondere sì o no. Queste associazioni dipendono dal contesto.

`avoidTogether` contiene coppie di caratteri che non devono apparire insieme fra le sei opzioni o nello stesso mazzo. Copre sinonimi, altri significati plausibili e associazioni vicine, per esempio 林 e 森, 海 e 洋, 木 e 树, 想 e 思. Quando si aggiunge una coppia verificare che ogni famiglia permetta ancora otto coppie giocabili. La classificazione dei radicali resta separata.

## HM-10
Per 们 la funzione di indicare più persone è illustrata con 朋友们 (amici). Per 信 la parentesi distingue la corrispondenza dalla lettera alfabetica. Fonte linguistica come in HM-09.

## HM-11 · Schede di composizione

Il Quiz carattere mostra automaticamente la forma scomposta dopo una risposta corretta o la soluzione. Le schede sostituiscono gli esempi d’uso. Le otto forme di base 人 口 水 木 女 手 日 心 restano intere. La divisione delle altre forme è didattica e visiva. I suggerimenti introdotti da «immagina» sono aiuti per la memoria. Le schede non classificano i radicali di dizionario.

Le divisioni sono state confrontate con CJK Decomposition in hanzi 4.1.2. In content/parts.json ogni numero di sizes indica quanti tratti consecutivi colorare per una parte. Gli altri tratti formano l’ultima parte. I file in content/strokes sono copie inalterate da [hanzi-writer-data 2.0.1](https://www.npmjs.com/package/hanzi-writer-data/v/2.0.1), da Make Me a Hanzi, © 1999 Arphic Technology Co., Ltd., distribuiti con la [licenza Arphic](../public/licenses/ARPHICPL.TXT).
