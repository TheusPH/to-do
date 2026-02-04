'use client';

import { useState } from 'react';
import InputTarefa from '@/components/InputTarefa';
import Botao from '@/components/Botao';

type Props = {
  onAdd: (texto: string) => void;
};

const InputPrincipal = ({ onAdd }: Props) => {
  const [texto, setTexto] = useState('');

  function adicionar() {
    if (texto.trim() === '') return;

    onAdd(texto); // 🔥 avisa a Page
    setTexto('');
  }

  return (
    <div className="flex gap-4 justify-center my-4">
      <InputTarefa value={texto} onChange={(e) => setTexto(e.target.value)} />
      <Botao onClick={adicionar} />
    </div>
  );
};

export default InputPrincipal;
