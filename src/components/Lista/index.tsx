type Props = {
  tarefas: string[];
};

const Lista = ({ tarefas }: Props) => {
  return (
    <div className="container m-auto mt-3">
      <ul>
        {tarefas.map((tarefa, i) => (
          <li key={i} className="bg-blue-300 mt-2 p-2 rounded-2xl flex justify-between flex-wrap">
            <div>{tarefa}</div>
            <div>
              <input type="radio" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Lista;
