# Hanzi A-J

Un gioco web in italiano per riconoscere i caratteri cinesi semplificati e capirne i componenti. È pensato per bambini di circa dieci anni e per partite brevi su iPad.

## Stato

Scegli una o più famiglie e una modalità.

- **Memory** con 4, 6 o 8 coppie di caratteri uguali. La traduzione compare solo sulle coppie trovate. Gli errori si possono ripassare sul dispositivo.
- **Memory Plus** con tutte le tessere scoperte. Abbina ogni carattere al suo significato.
- **Quiz carattere** per trovare il carattere dato il significato. Dopo la risposta, scopri come si combinano le parti dei caratteri composti.
- **Quiz significato** per trovare la traduzione dato il carattere.

Ogni quiz propone 10 domande con 6 scelte. Puoi riprovare o mostrare la soluzione. Conta il primo tentativo. Le 100 etichette didattiche e le esclusioni sono descritte in [contenuti](docs/content.md).

## Sviluppo con Node.js 24

```sh
npm ci
npm run dev
```

Esegui `npm test` per dati e mazzi, `npm run build` per TypeScript e build statica, poi `npm run preview` per provarla. Pubblicazione tramite [GitHub Pages](docs/adr/0002-pages.md).

## Da dove ripartire

1. Leggi [AGENTS.md](AGENTS.md) e [TASKS.md](TASKS.md).
2. Consulta [prodotto](docs/product.md), [contenuti](docs/content.md) e [decisione tecnica](docs/adr/0001-stack.md).
3. Per la pubblicazione, segui [deploy](docs/deploy.md). Per le modifiche già fatte, leggi [CHANGELOG.md](CHANGELOG.md).

La prima collezione è in [content/collections/primi-100.json](content/collections/primi-100.json).
