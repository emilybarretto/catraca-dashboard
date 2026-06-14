import { Suspense } from "react";
import { Route, Switch } from "wouter";
import Home from "./pages/Home";

function App() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={() => <div>Página não encontrada</div>} />
      </Switch>
    </Suspense>
  );
}

export default App;
