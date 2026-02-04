/**
 * src/components/InputTarefa/index.tsx
 * ------------------------------------------------------------
 * Componente do campo de texto.
 *
 * Por que existe?
 * - Deixar o input reaproveitável e manter o estilo num lugar só.
 *
 * Para onde vai?
 * - É usado dentro de src/widgets/InputPrincipal.tsx
 */
type Props = {
  // Valor atual do input (componente controlado)
  value: string;

  // Função que roda quando o usuário digita
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const InputTarefa = ({ value, onChange }: Props) => {
  return (
    <input
      type="text" // Campo de texto normal
      value={value} // O que aparece no input vem do estado do componente pai
      onChange={onChange} // Quando digita, avisa o pai para atualizar o estado
      placeholder="Digite a tarefa" // Texto de ajuda quando está vazio
      className="
        bg-gray-300 w-full max-w-xl p-2 rounded-full
      "
    />
  );
};

export default InputTarefa;
