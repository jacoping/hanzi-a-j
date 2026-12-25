# Lavoro da fare

Prossimi passi: completare HM-02 con accesso al registro npm e portare avanti HM-03 in parallelo.

| ID | Stato | Dipende da | Risultato atteso |
| --- | --- | --- | --- |
| HM-00 | Fatto | | Piano, guida di consegna e 100 voci iniziali nel repository locale |
| HM-01 | Fatto | | Piano e dati integrati su `main` con [PR #1](https://github.com/jacoping/hanzi-a-j/pull/1) |
| HM-02 | Parziale | | Scaffold e Wrangler su `codex/hm-02-workers-scaffold`. Da generare il lockfile e verificare build e anteprima Workers |
| HM-03 | Pronto | | Rivedere significati, casi ambigui e classificazioni. Archiviare fonte e versione Unihan. Aggiungere schema e validazione delle collezioni |
| HM-04 | Pianificato | HM-02, HM-03 | Scelta della collezione e delle famiglie, esplorazione e Memory fino al riepilogo. Nessuna coppia ambigua nella stessa partita |
| HM-05 | Pianificato | HM-04 | Schede dei radicali con esempi verificati, prova di riconoscimento e ripasso delle coppie difficili |
| HM-06 | Pianificato | HM-05 | Verifica del flusso su Safari iPad, telefono e tastiera. Verifica una seconda collezione di prova tramite i soli dati |
| HM-07 | Pianificato | HM-01, HM-06 | Collegare Workers Builds, completare il primo deploy e registrare URL e commit |

Per ogni task in corso, annotare sotto: ID, branch o PR, responsabile, blocco e prossimo passo. Alla chiusura, indicare in CHANGELOG evidenze e limiti.

## Consegna attuale

Il remoto è jacoping/hanzi-a-j. La configurazione tecnica è proposta e va consolidata con il primo scaffold.

HM-02: npm restituisce HTTP 403 nell’ambiente corrente. Con accesso al registro eseguire `npm install`, salvare `package-lock.json`, eseguire `npm run build` e `npm run deploy:dry-run`, poi verificare l’anteprima Wrangler sulla home e su una rotta di navigazione.
