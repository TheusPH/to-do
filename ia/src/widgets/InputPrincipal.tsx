/**
 * src/widgets/InputPrincipal.tsx
 * ------------------------------------------------------------
 * Widget que junta:
 * - um campo de texto (InputTarefa)
 * - um botão (Botao)
 *
 * Por que existe?
 * - Para a Page não ficar gigante e para reutilizar esse "bloco" no futuro.
 *
 * Para onde vai?
 * - Usado em src/app/page.tsx. Ele avisa a Page quando o usuário quer adicionar.
 */
'use client'; // Usa useState e eventos de input, então precisa rodar no cliente

import { useState } from 'react';
import InputTarefa from '@/components/InputTarefa';
import Botao from '@/components/Botao';

type Props = {
  /**
   * Callback que a Page fornece.
   * - Quando chamamos onAdd("texto"), a Page adiciona na lista.
   */
  onAdd: (texto: string) => void;
};

const InputPrincipal = ({ onAdd }: Props) => {
  /**
   * Estado do texto digitado.
   * - Componente controlado: o value do input vem daqui.
   */
  const [texto, setTexto] = useState('');

  /**
   * Função chamada ao clicar no botão "Adicionar".
   */
  function adicionar() {
    // trim() remove espaços no começo/fim.
    // Se ficar vazio, não faz nada (evita tarefa em branco).
    if (texto.trim() === '') return;

    // "Sobe" a informação para a Page (pai).
    onAdd(texto);

    // Limpa o input depois de adicionar.
    setTexto('');
  }

  return (
    <div className="flex gap-4 justify-center my-4">
      {/**
        * Input controlado:
        * - value recebe o estado
        * - onChange atualiza o estado a cada digitação
        */}
      <InputTarefa value={texto} onChange={(e) => setTexto(e.target.value)} />

      {/**
        * Botão simples:
        * - ao clicar chama a função "adicionar"
        */}
      <Botao onClick={adicionar} />
    </div>
  );
};

export default InputPrincipal;
