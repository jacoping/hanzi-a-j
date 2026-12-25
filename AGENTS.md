# Guida per chi riprende il progetto

1. Leggi README, TASKS e il documento relativo al task. Controlla branch, modifiche locali e ultimi commit prima di cambiare file.
2. Scegli il primo task disponibile segnato **Pronto** con dipendenze chiuse. Indica branch e stato in TASKS. Se un task è bloccato, registra il motivo e continua con il primo task indipendente.
3. Lavora su un branch dedicato. Tieni dati, logica del gioco e interfaccia separati. Rispetta il contratto delle collezioni. Evita modifiche al significato o alla classificazione delle voci senza una fonte e una nota editoriale.
4. Applica i criteri di chiusura del task. Registra i controlli effettuati e distingui il simulatore dal dispositivo fisico.
5. Nello stesso commit o PR aggiorna TASKS e CHANGELOG. Aggiorna il README se cambiano comandi o stato. Per una decisione che cambia un contratto, aggiungi un ADR con contesto, scelta e conseguenze. Annota il prossimo task.
6. Il merge su main può pubblicare il sito quando Workers Builds è collegato. Lascia tracciati URL, esito e commit distribuito in docs/deploy.md.
