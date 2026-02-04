type Props = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const InputTarefa = ({ value, onChange }: Props) => {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder="Digite a tarefa"
      className="bg-gray-300 w-full max-w-xl p-2 rounded-full"
    />
  );
};

export default InputTarefa;
