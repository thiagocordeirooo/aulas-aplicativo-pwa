import { useEffect } from "react";
import { buscarUsuarioLogado } from "../../servicos/usuarios.servico";
import Avatar from "../Avatar/Avatar";
import "./Cabecalho.css";
import { useState } from "react";
import { Link } from "react-router-dom";

function Cabecalho() {
  const [usuarioLogado, setUsuarioLogado] = useState();

  useEffect(() => {
    const buscar = () => {
      if (!usuarioLogado) {
        const usuario = buscarUsuarioLogado();
        setUsuarioLogado(usuario);
      }
    };

    buscar();
  }, [usuarioLogado]);

  return (
    <header className="Cabecalho_root">
      <Link to="/">
        <img
          src="/logo.png"
          style={{
            width: "24px",
            height: 24,
          }}
        />
      </Link>

      {usuarioLogado && (
        <Link to="/perfil-usuario">
          <Avatar nome={usuarioLogado.nome} />
        </Link>
      )}
    </header>
  );
}

export default Cabecalho;
