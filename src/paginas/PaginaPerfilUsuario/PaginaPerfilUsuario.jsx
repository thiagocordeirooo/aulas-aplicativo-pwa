import { useNavigate } from "react-router-dom";
import BotaoCustomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";
import CampoCustomizado from "../../componentes/CampoCustomizado/CampoCustomizado";
import Principal from "../../componentes/Principal/Principal";
import {
  buscarUsuarioLogado,
  logoutUsuario,
} from "../../servicos/usuarios.servico";
import Avatar from "../../componentes/Avatar/Avatar";
import { useState } from "react";

function PaginaPerfilUsuario() {
  const navigate = useNavigate();
  const usuarioLogado = buscarUsuarioLogado();

  const [fotoUsuario, setFotoUsuario] = useState();

  const sair = () => {
    if (confirm("Deseja realmente sair?")) {
      logoutUsuario();
      navigate("/login");
    }
  };

  return (
    <Principal titulo="Meu Perfil">
      <label htmlFor="fotoUsuario" style={{ cursor: "pointer", margin: "0 auto" }}>
        <Avatar nome={usuarioLogado.nome} imagem={fotoUsuario} tamanho={128} />
        <CampoCustomizado
          id="fotoUsuario"
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => {
            const imagem = e.target.files[0];
            if (imagem) {
              const reader = new FileReader();
              reader.onload = (event) => {
                setFotoUsuario(event.target.result);
              };
              reader.readAsDataURL(imagem);
            }
          }}
        />
      </label>

      <CampoCustomizado label="Nome" value={usuarioLogado.nome} disabled />
      <CampoCustomizado label="Email" value={usuarioLogado.email} disabled />

      <BotaoCustomizado tipo="primario" aoClicar={sair}>
        Sair
      </BotaoCustomizado>
    </Principal>
  );
}

export default PaginaPerfilUsuario;
