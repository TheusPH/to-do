/**
 * src/components/Botao/index.tsx
 * ------------------------------------------------------------
 * Componente do botão "Adicionar".
 *
 * Por que existe?
 * - Reuso e padronização (você pode trocar estilo/behavior em um lugar só).
 *
 * Para onde vai?
 * - Usado em src/widgets/InputPrincipal.tsx
 */
type Props = {
  // Função chamada quando o usuário clica
  onClick: () => void;
};

const Botao = ({ onClick }: Props) => {
  return (
    <button
      onClick={onClick}
      className="bg-blue-500 text-white px-4 py-2 rounded-full"
    >
      Adicionar
    </button>
  );
};

export default Botao;
