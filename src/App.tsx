import { Entete } from "./components/Entete.tsx";
import { catalogue } from "./catalogue.ts";
import { Catalogue } from "./components/Catalogue.tsx";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} />
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}
export default App;
