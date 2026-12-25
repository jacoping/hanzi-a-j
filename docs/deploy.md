# Deploy su Cloudflare Workers

Wrangler è configurato per servire `dist/` come sito a pagina singola. Il Worker remoto è da creare dopo la verifica di HM-02. URL e commit pubblicato saranno registrati qui.

1. Usare il repository GitHub [jacoping/hanzi-a-j](https://github.com/jacoping/hanzi-a-j). L’accesso è già stato verificato.
2. Completare HM-02 e integrare l'app su `main` attraverso una PR. La root del repository conterrà `package.json`, lockfile e `wrangler.jsonc`. Configurare il nome `hanzi-a-j` e la directory degli asset `./dist`.
3. Aprire Cloudflare → Workers & Pages → Create application → GitHub. Autorizzare l'app di Cloudflare per il solo repository interessato quando richiesto e selezionarlo.
4. Impostare `NODE_VERSION=24` nelle variabili di build. Impostare branch `main`, root `/`, build `npm run build` e deploy `npx wrangler deploy`. Il nome del Worker deve coincidere con il campo `name` in Wrangler.
5. Fare Save and Deploy, aprire l'indirizzo `workers.dev` e completare una partita su Safari iPad. Registrare URL, esito e commit qui.

Il sito su `workers.dev` è pubblico se non si configura un controllo di accesso.

Riferimenti: [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) e [configurazione di Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/).
