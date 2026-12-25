# Pubblicazione su GitHub Pages

Sito [Hanzi A-J](https://jacoping.github.io/hanzi-a-j/). Deploy del commit ebf1340 con Memory e Quiz confermato da GitHub Actions (deployment 8850270384). Verifica su Safari iPad ancora aperta.

1. In Settings → Pages del repository selezionare GitHub Actions come Source. Per repository privati verificare il [piano supportato](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) e la visibilità desiderata. Il sito potrebbe essere pubblico anche se il codice è privato.
2. Integrare il branch tramite PR su main. Il workflow Hanzi Pages esegue test e build sulle PR. Su main pubblica dist attraverso l'ambiente github-pages. Per ripetere il deploy avviare il workflow manualmente da main.
3. Controllare l'URL restituito dal job deploy, completare una partita su Safari iPad e registrare qui URL, commit ed esito.

Nessuna credenziale Cloudflare richiesta. Vedi [decisione 0002](adr/0002-pages.md).
