import { Entete } from "./components/Entete.tsx";
import { catalogue } from "./catalogue.ts";
import { CarteProduit } from "./components/CarteProduit.tsx";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <CarteProduit produit={catalogue[0]} />
    </>
  );
}
export default App;
