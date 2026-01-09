import React from "react";
import { Link } from "wouter";
import { Section } from "../components/Section";

export function NotFound() {
  return (
    <Section>
      <div className="max-w-xl">
        <h1 className="h1">Página não encontrada</h1>
        <p className="p mt-4">
          O endereço acessado não existe. Volte para a página inicial.
        </p>
        <div className="mt-6">
          <Link href="/" className="btn-primary">Ir para Home</Link>
        </div>
      </div>
    </Section>
  );
}
