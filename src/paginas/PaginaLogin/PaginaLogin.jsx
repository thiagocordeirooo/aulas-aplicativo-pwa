import { Link, useNavigate } from "react-router-dom";
import BotaoCustomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";
import CampoCustomizado from "../../componentes/CampoCustomizado/CampoCustomizado";
import Principal from "../../componentes/Principal/Principal";
import "./PaginaLogin.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { loginUsuario } from "../../servicos/usuarios.servico";

function PaginaLogin() {
  const navigate = useNavigate();
  const [formLogin, setFormLogin] = useState({
    email: "",
    senha: "",
  });

  const entrar = () => {
    try {
      if (!formLogin.email || !formLogin.senha) {
        throw new Error("Preencha todos os campos.");
      }

      loginUsuario(formLogin);
      navigate("/lista-produtos");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <Principal>
      <img
        src="/logo.png"
        Principal
        alt="Logo da aplicação"
        className="PaginaLogin_logo"
      />

      <h2 className="PaginaLogin_titulo">Login</h2>
      <CampoCustomizado
        label="Email"
        type="email"
        value={formLogin.email}
        onChange={(e) => setFormLogin({ ...formLogin, email: e.target.value })}
      />
      <CampoCustomizado
        label="Senha"
        type="password"
        value={formLogin.senha}
        onChange={(e) => setFormLogin({ ...formLogin, senha: e.target.value })}
      />
      <BotaoCustomizado tipo="primario" aoClicar={entrar}>
        Entrar
      </BotaoCustomizado>

      <span className="PaginaLogin_link_cadastro">
        Não tem uma conta? <Link to="/cadastro-usuario">Cadastre-se</Link>
      </span>
    </Principal>
  );
}

export default PaginaLogin;
