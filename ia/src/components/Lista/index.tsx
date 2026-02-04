/**
 * src/components/Lista/index.tsx
 * ------------------------------------------------------------
 * Componente responsável por exibir as tarefas.
 *
 * Por que existe?
 * - Separar responsabilidade: a Page cuida do estado, a Lista cuida só do visual.
 *
 * Para onde vai?
 * - É usado em src/app/page.tsx (Home).
 */
type Props = {
  // Recebe um array de strings (cada string é uma tarefa)
  tarefas: string[];
};

const Lista = ({ tarefas }: Props) => {
  return (
    <div className="container m-auto mt-3">
      <ul>
        {/**
          * map(): percorre cada tarefa e renderiza um <li>.
          * - i é o índice (usado no key).
          *
          * Dica:
          * - Quando possível, prefira um id único no key (ex: uuid),
          *   mas para lista simples, índice pode ser ok.
          */}
        {tarefas.map((tarefa, i) => (
          <li
            key={i}
            className="
              bg-blue-300 mt-2 p-2 rounded-2xl
              flex justify-between flex-wrap
            "
          >
            {/**
              * Parte do texto da tarefa.
              */}
            <div>{tarefa}</div>

            {/**
              * Aqui parece ser um "placeholder" para marcar concluído, por exemplo.
              * - No momento é só visual (não está ligado a nenhum estado).
              *
              * Se você quiser transformar em "concluída/não concluída",
              * você teria que:
              * - guardar esse status no estado (na Page),
              * - passar uma função para alterar,
              * - e controlar o checked do input.
              */}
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
