type Props = {
  onClick: () => void;
};

const Botao = ({ onClick }: Props) => {
  return (
    <button onClick={onClick} className="bg-blue-500 text-white px-4 py-2 rounded-full">
      Adicionar
    </button>
  );
};

export default Botao;
