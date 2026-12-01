import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

import PaginaInicial from "./paginas/PaginaInicial/PaginaInicial";
import PaginaListaProdutos from "./paginas/PaginaListaProdutos/PaginaListaProdutos";
import PaginaListaTarefas from "./paginas/PaginaListaTarefas/PaginaListaTarefas";
import PaginaCadastroCliente from "./paginas/PaginaCadastroCliente/PaginaCadastroCliente";
import PaginaListaClientes from "./paginas/PaginaListaClientes/PaginaListaClientes";
import PaginaCadastroUsuario from "./paginas/PaginaCadastroUsuario/PaginaCadastroUsuario";
import PaginaLogin from "./paginas/PaginaLogin/PaginaLogin";
import ValidarAutenticacao from "./ValidarAutenticacao";
import PaginaPerfilUsuario from "./paginas/PaginaPerfilUsuario/PaginaPerfilUsuario";
import Cabecalho from "./componentes/Cabecalho/Cabecalho";
import Rodape from "./componentes/Rodape/Rodape";

const LayoutDefault = () => {
  return (
    <>
      <Cabecalho />
      <Outlet />
      <Rodape />
    </>
  );
};

const roteador = createBrowserRouter([
  {
    path: "",
    element: <LayoutDefault />,
    children: [
      {
        path: "cadastro-usuario",
        element: <PaginaCadastroUsuario />,
      },
      {
        path: "login",
        element: <PaginaLogin />,
      },
      {
        path: "",
        element: <ValidarAutenticacao />,
        children: [
          {
            path: "",
            element: <PaginaInicial />,
          },
          {
            path: "lista-produtos",
            element: <PaginaListaProdutos />,
          },
          {
            path: "lista-tarefas",
            element: <PaginaListaTarefas />,
          },
          {
            path: "cadastro-cliente/:id?",
            element: <PaginaCadastroCliente />,
          },
          {
            path: "lista-clientes",
            element: <PaginaListaClientes />,
          },
          {
            path: "perfil-usuario",
            element: <PaginaPerfilUsuario />,
          },
        ],
      },
    ],
  },
]);

function Roteador() {
  return <RouterProvider router={roteador} />;
}

export default Roteador;
