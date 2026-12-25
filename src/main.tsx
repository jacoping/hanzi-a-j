import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import collection from '../content/collections/primi-100.json';
import './styles.css';

function App() {
  return (
    <main>
      <header>
        <h1>Hanzi A-J</h1>
        <p>Esplora i caratteri cinesi e scopri come sono fatti.</p>
      </header>
      <section aria-labelledby="collection-title">
        <h2 id="collection-title">{collection.title}</h2>
        <p>{collection.entries.length} caratteri in {collection.families.length} famiglie</p>
        <ul className="families">
          {collection.families.map((family) => (
            <li key={family.id}>
              <span className="hanzi" lang={collection.language}>{family.forms.join(' / ')}</span>
              <span>{family.label}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Il contenitore della pagina è assente.');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
