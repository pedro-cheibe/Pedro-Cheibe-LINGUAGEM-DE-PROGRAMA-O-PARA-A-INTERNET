import React, { createContext, useContext, useReducer, useState } from "react";

const TarefasContext = createContext();

const estadoInicial = {
  tarefas: [],
  filtro: "todas",
};

function reducer(state, action) {
  switch (action.type) {
    case "ADICIONAR":
      return {
        ...state,
        tarefas: [
          ...state.tarefas,
          { id: Date.now(), nome: action.nome, concluida: false },
        ],
      };

    case "ALTERNAR":
      return {
        ...state,
        tarefas: state.tarefas.map((tarefa) =>
          tarefa.id === action.id
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
        ),
      };

    case "FILTRAR":
      return { ...state, filtro: action.filtro };

    default:
      return state;
  }
}

function TarefasProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, estadoInicial);

  return (
    <TarefasContext.Provider value={{ state, dispatch }}>
      {children}
    </TarefasContext.Provider>
  );
}

function Tarefa({ tarefa }) {
  const { dispatch } = useContext(TarefasContext);

  return (
    <li style={estilos.item}>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => dispatch({ type: "ALTERNAR", id: tarefa.id })}
      />
      <span
        style={{
          marginLeft: 10,
          textDecoration: tarefa.concluida ? "line-through" : "none",
          color: tarefa.concluida ? "#888" : "#000",
        }}
      >
        {tarefa.nome}
      </span>
    </li>
  );
}

function ListaDeTarefas() {
  const { state } = useContext(TarefasContext);

  const tarefasFiltradas = state.tarefas.filter((tarefa) => {
    if (state.filtro === "concluidas") return tarefa.concluida;
    if (state.filtro === "pendentes") return !tarefa.concluida;
    return true;
  });

  if (tarefasFiltradas.length === 0) {
    return <p>Nenhuma tarefa encontrada.</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tarefasFiltradas.map((tarefa) => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

function Filtros() {
  const { state, dispatch } = useContext(TarefasContext);

  const botoes = [
    { valor: "todas", texto: "Todas" },
    { valor: "concluidas", texto: "Concluídas" },
    { valor: "pendentes", texto: "Pendentes" },
  ];

  return (
    <div style={{ marginBottom: 15 }}>
      {botoes.map((botao) => (
        <button
          key={botao.valor}
          onClick={() => dispatch({ type: "FILTRAR", filtro: botao.valor })}
          style={{
            ...estilos.botao,
            marginRight: 8,
            backgroundColor: state.filtro === botao.valor ? "#1976d2" : "#ddd",
            color: state.filtro === botao.valor ? "#fff" : "#000",
          }}
        >
          {botao.texto}
        </button>
      ))}
    </div>
  );
}

function FormularioTarefa() {
  const { dispatch } = useContext(TarefasContext);
  const [texto, setTexto] = useState("");

  function adicionar() {
    if (texto.trim() === "") return;
    dispatch({ type: "ADICIONAR", nome: texto.trim() });
    setTexto("");
  }

  return (
    <div style={{ marginBottom: 15 }}>
      <input
        type="text"
        placeholder="Digite o nome da tarefa"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && adicionar()}
        style={estilos.input}
      />
      <button onClick={adicionar} style={estilos.botao}>
        Adicionar
      </button>
    </div>
  );
}

function App() {
  return (
    <TarefasProvider>
      <div style={estilos.container}>
        <h1>Gerenciador de Tarefas</h1>
        <FormularioTarefa />
        <Filtros />
        <ListaDeTarefas />
      </div>
    </TarefasProvider>
  );
}

const estilos = {
  container: {
    maxWidth: 450,
    margin: "40px auto",
    padding: 20,
    fontFamily: "Arial, sans-serif",
    border: "1px solid #ccc",
    borderRadius: 8,
  },
  input: {
    padding: 8,
    width: "65%",
    marginRight: 8,
  },
  botao: {
    padding: "8px 12px",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
    backgroundColor: "#1976d2",
    color: "#fff",
  },
  item: {
    padding: "8px 0",
    borderBottom: "1px solid #eee",
  },
};

export default App;
