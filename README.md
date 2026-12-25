# Hanzi A-J

Un gioco web in italiano per riconoscere i caratteri cinesi semplificati e capirne i componenti. È pensato per bambini di circa dieci anni e per partite brevi su iPad.

## Stato

La PR iniziale è integrata. Lo scaffold mostra le dieci famiglie della prima collezione. Il Memory e la revisione dei radicali sono nei task successivi. Il deploy Cloudflare è da eseguire.

## Sviluppo locale

Usa Node 24 (vedi `.node-version`). Nel primo ambiente con accesso al registro npm, esegui `npm install` per generare il lockfile e aggiungilo al repository. Dopo il commit del lockfile, usa `npm ci`.

- `npm run dev` avvia Vite.
- `npm run build` controlla TypeScript e genera gli asset in `dist/`.
- Dopo il build, `npm run preview:workers` serve gli asset localmente con Wrangler.
- `npm run deploy:dry-run` prepara il deploy senza pubblicare.

## Da dove ripartire

1. Leggi [AGENTS.md](AGENTS.md) e [TASKS.md](TASKS.md).
2. Consulta [prodotto](docs/product.md), [contenuti](docs/content.md) e [decisione tecnica](docs/adr/0001-stack.md).
3. Per la pubblicazione, segui [deploy](docs/deploy.md). Per le modifiche già fatte, leggi [CHANGELOG.md](CHANGELOG.md).

La prima collezione è in [content/collections/primi-100.json](content/collections/primi-100.json).
