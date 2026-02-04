'use client';

import { useState } from 'react';
import InputPrincipal from '@/widgets/InputPrincipal';
import Lista from '@/components/Lista';

export default function Home() {
  const [tarefas, setTarefas] = useState<string[]>([]);

  function adicionarTarefa(texto: string) {
    setTarefas([...tarefas, texto]);
  }

  return (
    <>
      <InputPrincipal onAdd={adicionarTarefa} />

      <hr className="bg-gray-500 my-4" />

      <Lista tarefas={tarefas} />
    </>
  );
}
