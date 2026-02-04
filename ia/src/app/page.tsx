/**
 * src/app/page.tsx
 * ------------------------------------------------------------
 * Essa é a "página inicial" (rota "/").
 *
 * Por que existe?
 * - No App Router, cada pasta pode ter um page.tsx, que vira uma rota.
 * - Este componente mantém o estado principal (lista de tarefas).
 *
 * Para onde vai?
 * - O Next renderiza esse componente quando o usuário acessa "/".
 */
'use client'; // Diz ao Next que este arquivo roda no navegador (precisa por causa do useState)

import { useState } from 'react'; // Hook para guardar estado (tarefas, texto, etc.)
import InputPrincipal from '@/widgets/InputPrincipal'; // Componente que contém input + botão
import Lista from '@/components/Lista'; // Componente que renderiza a lista

export default function Home() {
  /**
   * Estado das tarefas.
   * - Começa vazio: []
   * - Sempre que você adicionar, atualiza e força re-render da página.
   */
  const [tarefas, setTarefas] = useState<string[]>([]);

  /**
   * Função que o InputPrincipal chama quando o usuário clica em "Adicionar".
   * - Recebe o texto e coloca na lista.
   *
   * Observação:
   * - Usamos [...tarefas, texto] para criar um novo array (imutabilidade),
   *   assim o React detecta a mudança e re-renderiza.
   */
  function adicionarTarefa(texto: string) {
    setTarefas([...tarefas, texto]);
  }

  return (
    <>
      {/**
        * Passamos a função para o componente filho.
        * - Ou seja: o filho não "mexe" diretamente no state daqui,
        *   ele apenas "avisa" (callback) e a página decide o que fazer.
        */}
      <InputPrincipal onAdd={adicionarTarefa} />

      {/* Separador visual entre o input e a lista */}
      <hr className="bg-gray-500 my-4" />

      {/**
        * Renderiza a lista e envia as tarefas como props.
        * - A Lista é "burra": só exibe o que recebe.
        */}
      <Lista tarefas={tarefas} />
    </>
  );
}
