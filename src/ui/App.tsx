import React from "react";
import { Route, Switch } from "wouter";
import { Layout } from "./Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Solution } from "./pages/Solution";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/sobre" component={About} />
        <Route path="/solucao" component={Solution} />
        <Route path="/contato" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}
