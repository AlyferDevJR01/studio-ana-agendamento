// ========================
// CONFIGURAÇÕES
// ========================

const procedimentos = {
  "Limpeza de Pele": 120,
  "Nanopigmentação": 150,
  "Sobrancelha na Linha": 40,
  "Sobrancelha na Henna": 60
};

const inicioDia = 9 * 60;
const fimDia = 21 * 60;
const intervalo = 30;

const agendamentos = {
  "2026-02-26": [
    { inicio: "15:00", duracao: 120 },
    { inicio: "18:00", duracao: 60 }
  ]
};

// ========================
// ELEMENTOS
// ========================

const procedimentoSelect = document.getElementById("procedimento");
const dataInput = document.getElementById("data");
const horarioSelect = document.getElementById("horario");
const info = document.getElementById("info");
const btnAgendar = document.getElementById("btnAgendar");

// ========================
// BLOQUEAR DATAS PASSADAS
// ========================

const hoje = new Date();
const dataHoje = hoje.toISOString().split("T")[0];
dataInput.min = dataHoje;

// ========================
// EVENTOS
// ========================

procedimentoSelect.addEventListener("change", atualizarHorarios);
dataInput.addEventListener("change", atualizarHorarios);
btnAgendar.addEventListener("click", enviar);

// ========================
// FUNÇÕES
// ========================

function atualizarHorarios() {
  horarioSelect.innerHTML = "<option value=''>Selecione um horário</option>";

  const procedimento = procedimentoSelect.value;
  const dataSelecionada = dataInput.value;

  if (!procedimento || !dataSelecionada) return;

  const duracao = procedimentos[procedimento];
  info.innerText = `Duração do procedimento: ${duracao} minutos`;

  const agora = new Date();
  const minutosAgora = agora.getHours() * 60 + agora.getMinutes();

  for (let h = inicioDia; h < fimDia; h += intervalo) {

    if (dataSelecionada === dataHoje && h < minutosAgora) continue;

    if (h + duracao > fimDia) continue;

    if (horarioOcupado(h, duracao, dataSelecionada)) continue;

    const horaFormatada = formatarHora(h);
    horarioSelect.innerHTML += `<option value="${horaFormatada}">${horaFormatada}</option>`;
  }
}

function horarioOcupado(inicioNovo, duracaoNova, data) {
  if (!agendamentos[data]) return false;

  const fimNovo = inicioNovo + duracaoNova;

  for (let ag of agendamentos[data]) {
    const inicioExistente = horaParaMinutos(ag.inicio);
    const fimExistente = inicioExistente + ag.duracao;

    if (inicioNovo < fimExistente && fimNovo > inicioExistente) {
      return true;
    }
  }

  return false;
}

function horaParaMinutos(hora) {
  const [h, m] = hora.split(":");
  return Number(h) * 60 + Number(m);
}

function formatarHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function enviar() {
  const nome = document.getElementById("nome").value.trim();
  const procedimento = procedimentoSelect.value;
  const data = dataInput.value;
  const horario = horarioSelect.value;

  if (!nome || !procedimento || !data || !horario) {
    alert("Preencha todos os campos para continuar.");
    return;
  }

  const duracao = procedimentos[procedimento];

  const mensagem = `Olá, me chamo ${nome} 😊
Gostaria de agendar o procedimento ${procedimento}
Data: ${data}
Horário: ${horario}
Duração: ${duracao} minutos`;

  const telefone = "5512983097372";
  const link = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

  window.open(link, "_blank");
}
