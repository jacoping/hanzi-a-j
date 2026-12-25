# Lavoro da fare

Prossimo passo di sviluppo: HM-03. Il piano iniziale è sul branch `codex/project-foundation`.

| ID | Stato | Dipende da | Risultato atteso |
| --- | --- | --- | --- |
| HM-00 | Fatto | | Piano, guida di consegna e 100 voci iniziali nel repository locale |
| HM-01 | In revisione | | Piano e dati sul branch `codex/project-foundation`, da integrare su `main` |
| HM-02 | Fatto (codex/hanzi-pages) | | Impostare Vite, React, TypeScript, lockfile e GitHub Pages per asset statici |
| HM-03 | Pronto | | Rivedere significati, casi ambigui e classificazioni. Archiviare fonte e versione Unihan. Aggiungere schema e validazione delle collezioni |
| HM-04 | Prototipo | HM-02, HM-03 | Scelta della collezione e delle famiglie, esplorazione e Memory fino al riepilogo. Nessuna coppia ambigua nella stessa partita |
| HM-05 | Ripasso parziale | HM-04 | Schede dei radicali con esempi verificati, prova di riconoscimento e ripasso delle coppie difficili |
| HM-06 | Pianificato | HM-05 | Verifica del flusso su Safari iPad, telefono e tastiera. Verifica una seconda collezione di prova tramite i soli dati |
| HM-07 | Pianificato | HM-01, HM-06 | Attivare Pages, completare il primo deploy e registrare URL e commit |

Per ogni task in corso, annotare sotto: ID, branch o PR, responsabile, blocco e prossimo passo. Alla chiusura, indicare in CHANGELOG evidenze e limiti.

## Consegna attuale

Codex su `codex/hanzi-pages` ha completato HM-02. HM-04 e HM-05 includono un prototipo sulla sola collezione iniziale. Proseguire con HM-03 prima di consolidare le etichette e introdurre le domande sui radicali. HM-07 richiede verifica del piano e attivazione Pages.

## HM-08 · Fatto su codex/quiz
Codex · Memory con caratteri identici e due quiz.

Verificati build, test e partite in Chromium. Prossimo passo HM-03.

## HM-09 · Fatto su codex/memory-plus
Codex · Revisione didattica HM-03, quiz e Memory Plus.
Verificati sette test, build e quattro modalità in Chromium. Restano schema, Unihan e revisione dei radicali per HM-03.

## HM-10 · Fatto su codex/esempi
Codex · Chiarire 们, 信 ed esempi dei quiz.
Otto test e build superati. Verificato il Quiz significato in Chromium. Segue HM-03.

## HM-11 · Fatto su codex/componenti
Codex · Composizione dei caratteri nel quiz.
Verificati tutti i 100 caratteri in Chromium. Segue HM-03 per la classificazione dei radicali di dizionario.
