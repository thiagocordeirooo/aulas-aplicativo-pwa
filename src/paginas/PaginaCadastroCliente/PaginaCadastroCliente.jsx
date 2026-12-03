/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import BotaoCustomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";
import CampoCustomizado from "../../componentes/CampoCustomizado/CampoCustomizado";
import Principal from "../../componentes/Principal/Principal";
import {
  formatarComMascara,
  MASCARA_CEP,
  MASCARA_CPF,
  MASCARA_TELEFONE,
} from "../../utils/formatarComMascara";
import { toast } from "react-toastify";
import validarCPF from "../../utils/validarCPF";
import validarEmail from "../../utils/validarEmail";
import { buscarClientes, salvarCliente } from "../../servicos/clientes.servico";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function PaginaCadastroCliente() {
  const navigate = useNavigate();
  const [formCliente, setFormCliente] = useState({
    id: "",
    nome: "",
    email: "",
    dataNascimento: "",
    telefone: "",
    cpf: "",
    cep: "",
    rua: "",
    bairro: "",
    cidade: "",
    estado: "",
  });

  const params = useParams();
  useEffect(() => {
    if (params.id) {
      const clienteParaEditar = buscarClientes().find(
        (item) => item.id === +params.id,
      );
      if (clienteParaEditar) {
        setFormCliente(clienteParaEditar);
      }
    }
  }, [params.id]);

  const salvar = () => {
    if (!formCliente.nome.trim() || !formCliente.email.trim()) {
      toast.error("Os campos nome e email são obrigatórios!");
      return;
    }

    if (!validarEmail(formCliente.email)) {
      toast.error("Email inválido!");
      return;
    }

    if (formCliente.cpf.trim() && !validarCPF(formCliente.cpf)) {
      toast.error("CPF inválido!");
      return;
    }

    salvarCliente(formCliente);
    toast.success("Cliente salvo com sucesso!");
    navigate("/lista-clientes");
  };

  const buscarCEP = async () => {
    try {
      const resposta = await axios.get(
        `https://viacep.com.br/ws/${formCliente.cep}/json/`,
      );

      setFormCliente({
        ...formCliente,
        rua: resposta.data.logradouro,
        bairro: resposta.data.bairro,
        cidade: resposta.data.localidade,
        estado: resposta.data.estado,
      });
    } catch (error) {}
  };

  const titulo = formCliente.id ? "Editar Cliente" : "Novo Cliente";

  return (
    <Principal titulo={titulo} voltarPara="/">
      <div style={{ display: "flex", gap: 16 }}>
        <CampoCustomizado
          label="CEP"
          value={formCliente.cep}
          onChange={(e) =>
            setFormCliente({
              ...formCliente,
              cep: formatarComMascara(e.target.value, MASCARA_CEP),
            })
          }
          onBlur={buscarCEP}
        />

        <CampoCustomizado
          label="Bairro"
          value={formCliente.bairro}
          onChange={(e) =>
            setFormCliente({ ...formCliente, bairro: e.target.value })
          }
        />
      </div>

      <CampoCustomizado
        label="Rua"
        value={formCliente.rua}
        onChange={(e) =>
          setFormCliente({ ...formCliente, rua: e.target.value })
        }
      />
      <div style={{ display: "flex", gap: 16 }}>
        <CampoCustomizado
          label="Cidade"
          value={formCliente.cidade}
          onChange={(e) =>
            setFormCliente({ ...formCliente, cidade: e.target.value })
          }
        />

        <CampoCustomizado
          label="Estado"
          value={formCliente.estado}
          onChange={(e) =>
            setFormCliente({ ...formCliente, estado: e.target.value })
          }
        />
      </div>
      <hr />
      <CampoCustomizado
        label="Nome"
        value={formCliente.nome}
        onChange={(e) =>
          setFormCliente({ ...formCliente, nome: e.target.value })
        }
        maxLength={50}
        rows={4}
      />
      <CampoCustomizado
        label="Email"
        value={formCliente.email}
        onChange={(e) =>
          setFormCliente({ ...formCliente, email: e.target.value })
        }
        maxLength={50}
      />
      <CampoCustomizado
        label="Data Nascimento"
        type="date"
        value={formCliente.dataNascimento}
        onChange={(e) =>
          setFormCliente({ ...formCliente, dataNascimento: e.target.value })
        }
      />
      <CampoCustomizado
        label="Telefone"
        type="tel"
        value={formCliente.telefone}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            telefone: formatarComMascara(e.target.value, MASCARA_TELEFONE),
          })
        }
      />
      <CampoCustomizado
        label="CPF"
        value={formCliente.cpf}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            cpf: formatarComMascara(e.target.value, MASCARA_CPF),
          })
        }
      />

      <CampoCustomizado
        type="file"
        accept="image/*"
        label="Foto"
        onChange={(e) => {
          const imagem = e.target.files[0];
          if (imagem) {
            const reader = new FileReader();
            reader.onload = (event) => {
              setFormCliente({ ...formCliente, foto: event.target.result });
            };
            reader.readAsDataURL(imagem);
          }
        }}
      />

      {formCliente.foto && (
        <div>
          <img
            src={formCliente.foto}
            alt="Foto do Cliente"
            style={{
              width: "150px",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        </div>
      )}

      <BotaoCustomizado tipo="primario" aoClicar={salvar}>
        Salvar
      </BotaoCustomizado>
    </Principal>
  );
}

export default PaginaCadastroCliente;
