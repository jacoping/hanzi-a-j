# 0001 · Stack iniziale proposto

**Stato:** scelto. React, TypeScript, Vite e Wrangler sono configurati nello scaffold. Validazione dei contenuti, font incluso e progressi sono nei task successivi.

**Contesto.** Interazioni semplici, dati strutturati, priorità a Safari su iPad, collezioni estendibili e pubblicazione su Cloudflare Workers.

**Scelta.** React e TypeScript con Vite, CSS responsivo e pulsanti HTML. Logica delle coppie separata dal rendering, con stati espliciti per due carte scoperte e fine partita. JSON Schema e Ajv per i contenuti. Noto Sans CJK SC come font Hanzi, servito localmente in WOFF2 con licenza inclusa. Workers Static Assets serve la build di Vite. Web Storage conserva sul dispositivo le informazioni di ripasso per collezione, con versione dello schema e gestione degli errori di lettura e scrittura.

**Conseguenze.** Le collezioni si aggiungono con un commit di contenuti. I progressi appartengono al browser e non si sincronizzano fra dispositivi. Funzioni come account e sincronizzazione richiederanno una decisione a parte.
