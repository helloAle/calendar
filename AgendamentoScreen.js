import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Platform,
} from 'react-native';

const { width } = Dimensions.get('window');

const DIAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const MESES = [
  'janeiro', 'fevereiro', 'mar?o', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

const HORARIOS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];

const INGRESSOS = [
  { label: '1 Ingresso Adulto', preco: 1 },
  { label: '2 Ingressos Adulto', preco: 2 },
  { label: '1 Adulto + 1 Crian?a', preco: 1.5 },
  { label: 'Fam?lia (2A + 2C)', preco: 3 },
];

function getDiasDoMes(ano, mes) {
  const primeiroDia = new Date(ano, mes, 1).getDay();
  const totalDias = new Date(ano, mes + 1, 0).getDate();
  return { primeiroDia, totalDias };
}

export default function AgendamentoScreen({ route, navigation }) {
  const { atracao } = route.params;

  const hoje = new Date();
  const [mesAtual, setMesAtual] = useState(hoje.getMonth());
  const [anoAtual, setAnoAtual] = useState(hoje.getFullYear());
  const [dataSelecionada, setDataSelecionada] = useState(hoje.getDate());
  const [horarioSelecionado, setHorarioSelecionado] = useState('10:00');
  const [ingressoIdx, setIngressoIdx] = useState(0);
  const [parqueB, setParqueB] = useState(false);
  const [dataBSelecionada, setDataBSelecionada] = useState(null);
  const [horarioBSelecionado, setHorarioBSelecionado] = useState(null);

  const isCombo = atracao.nome.toLowerCase().includes('combo');

  const { primeiroDia, totalDias } = useMemo(
    () => getDiasDoMes(anoAtual, mesAtual),
    [anoAtual, mesAtual]
  );

  const precoTotal = useMemo(() => {
    const base = parseFloat(atracao.preco.replace('R$ ', '').replace('.', '').replace(',', '.'));
    return (base * INGRESSOS[ingressoIdx].preco).toFixed(0);
  }, [atracao, ingressoIdx]);

  const mudarMes = (dir) => {
    let novoMes = mesAtual + dir;
    let novoAno = anoAtual;
    if (novoMes > 11) { novoMes = 0; novoAno++; }
    if (novoMes < 0) { novoMes = 11; novoAno--; }
    setMesAtual(novoMes);
    setAnoAtual(novoAno);
    setDataSelecionada(null);
  };

  const renderCalendario = (
    mes, ano, diaAtivo, setDia,
    mesLabel = `${MESES[mes]} de ${ano}`
  ) => {
    const { primeiroDia: pd, totalDias: td } = getDiasDoMes(ano, mes);
    const cells = [];
    for (let i = 0; i < pd; i++) cells.push(null);
    for (let d = 1; d <= td; d++) cells.push(d);

    const ehPassado = (d) => {
      const data = new Date(ano, mes, d);
      const ontem = new Date();
      ontem.setHours(0, 0, 0, 0);
      return data < ontem;
    };

    return (
      <View style={styles.calendarWrap}>
        <View style={styles.calNav}>
          <TouchableOpacity onPress={() => mudarMes(-1)} style={styles.navBtn}>
            <Text style={styles.navBtnText}>?</Text>
          </TouchableOpacity>
          <Text style={styles.calMes}>{mesLabel}</Text>
          <TouchableOpacity onPress={() => mudarMes(1)} style={styles.navBtn}>
            <Text style={styles.navBtnText}>?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.diasSemana}>
          {DIAS_SEMANA.map((d, i) => (
            <Text key={i} style={styles.diaSemanaText}>{d}</Text>
          ))}
        </View>

        <View style={styles.diasGrid}>
          {cells.map((dia, i) => {
            if (!dia) return <View key={`e-${i}`} style={styles.celula} />;
            const passado = ehPassado(dia);
            const selecionado = dia === diaAtivo;
            return (
              <TouchableOpacity
                key={`d-${dia}`}
                style={[
                  styles.celula,
                  selecionado && styles.celulaAtiva,
                  passado && styles.celulaPassada,
                ]}
                onPress={() => !passado && setDia(dia)}
                disabled={passado}
              >
                <Text
                  style={[
                    styles.celulaText,
                    selecionado && styles.celulaTextAtiva,
                    passado && styles.celulaTextPassada,
                  ]}
                >
                  {dia}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  const renderHorarios = (ativo, setAtivo) => (
    <View style={styles.horariosGrid}>
      {HORARIOS.map((h) => (
        <TouchableOpacity
          key={h}
          style={[styles.horarioPill, ativo === h && styles.horarioPillAtivo]}
          onPress={() => setAtivo(h)}
        >
          <Text style={[styles.horarioText, ativo === h && styles.horarioTextAtivo]}>
            {h}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Topo vermelho / cor da atra??o */}
      <View style={[styles.topoBanner, { backgroundColor: atracao.corSecundaria }]}>
        <TouchableOpacity style={styles.fecharBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.fecharText}>?</Text>
        </TouchableOpacity>
        <Text style={styles.topoEmoji}>{atracao.emoji}</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* T?tulo */}
        <Text style={styles.titulo}>{atracao.nome.toUpperCase()}</Text>
        <Text style={styles.subtitulo}>
          Selecione abaixo a data e hor?rio de visita{isCombo ? ' para cada atra??o' : ''}
        </Text>

        <View style={styles.divider} />

        {/* Parque A */}
        <View style={styles.secaoHeader}>
          <Text style={styles.secaoTitulo}>PARQUE A</Text>
          <Text style={styles.chevron}>?</Text>
        </View>

        <Text style={styles.labelSecao}>Selecione a Data</Text>
        {renderCalendario(mesAtual, anoAtual, dataSelecionada, setDataSelecionada)}

        <Text style={styles.labelSecao}>Selecione o Hor?rio</Text>
        {renderHorarios(horarioSelecionado, setHorarioSelecionado)}

        <View style={styles.divider} />

        {/* Parque B (s? para combos) */}
        {isCombo && (
          <>
            <TouchableOpacity
              style={styles.secaoHeader}
              onPress={() => setParqueB(!parqueB)}
            >
              <View>
                <Text style={[styles.secaoTitulo, { color: parqueB ? '#111' : '#999' }]}>
                  PARQUE B
                </Text>
                {!parqueB && (
                  <Text style={styles.aguardando}>Aguardando Data</Text>
                )}
              </View>
              <Text style={styles.chevron}>?</Text>
            </TouchableOpacity>

            {parqueB && (
              <>
                <Text style={styles.labelSecao}>Selecione a Data</Text>
                {renderCalendario(mesAtual, anoAtual, dataBSelecionada, setDataBSelecionada)}
                <Text style={styles.labelSecao}>Selecione o Hor?rio</Text>
                {renderHorarios(horarioBSelecionado, setHorarioBSelecionado)}
              </>
            )}

            <View style={styles.divider} />
          </>
        )}

        {/* Quantidade */}
        <View style={styles.secaoHeader}>
          <Text style={styles.secaoTitulo}>QUANTIDADE</Text>
          <View style={styles.quantidadeRight}>
            {INGRESSOS.map((ing, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setIngressoIdx(i)}
                style={[
                  styles.ingressoOpcao,
                  ingressoIdx === i && styles.ingressoOpcaoAtiva,
                ]}
              >
                <Text
                  style={[
                    styles.ingressoText,
                    ingressoIdx === i && styles.ingressoTextAtivo,
                  ]}
                >
                  {ing.label} ({i === 0
                    ? atracao.preco
                    : `R$ ${precoTotal}`})
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Rodap? fixo */}
      <View style={styles.rodape}>
        <View>
          <Text style={styles.rodapeLabelTotal}>TOTAL:</Text>
          <Text style={styles.rodapePreco}>R${precoTotal}</Text>
        </View>
        <TouchableOpacity
          style={styles.btnProximo}
          onPress={() => {
            if (!dataSelecionada || !horarioSelecionado) return;
            navigation.navigate('Confirmacao', {
              atracao,
              data: `${dataSelecionada}/${mesAtual + 1}/${anoAtual}`,
              horario: horarioSelecionado,
              ingresso: INGRESSOS[ingressoIdx].label,
              total: `R$ ${precoTotal}`,
            });
          }}
          activeOpacity={0.85}
        >
          <Text style={styles.btnProximoText}>Pr?ximo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const CELULA_SIZE = Math.floor((width - 48 - 32) / 7);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },

  topoBanner: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  fecharBtn: {
    position: 'absolute',
    top: 48,
    right: 20,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fecharText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  topoEmoji: { fontSize: 40, marginTop: 20 },

  scroll: { flex: 1 },
  scrollContent: { padding: 24 },

  titulo: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  subtitulo: { fontSize: 13, color: '#666', lineHeight: 18, marginBottom: 16 },

  divider: { height: 1, backgroundColor: '#EBEBEB', marginVertical: 20 },

  secaoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  secaoTitulo: { fontSize: 13, fontWeight: '800', color: '#111', letterSpacing: 1.5 },
  chevron: { fontSize: 16, color: '#999' },
  aguardando: { fontSize: 12, color: '#999', marginTop: 2 },

  labelSecao: { fontSize: 13, color: '#333', fontWeight: '600', marginBottom: 12 },

  // Calend?rio
  calendarWrap: { marginBottom: 8 },
  calNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  navBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: '#DDD', justifyContent: 'center', alignItems: 'center' },
  navBtnText: { fontSize: 20, color: '#333', lineHeight: 22 },
  calMes: { fontSize: 14, fontWeight: '700', color: '#111', textTransform: 'lowercase' },

  diasSemana: { flexDirection: 'row', marginBottom: 4 },
  diaSemanaText: {
    width: CELULA_SIZE,
    textAlign: 'center',
    fontSize: 11,
    color: '#AAA',
    fontWeight: '600',
    paddingVertical: 4,
  },

  diasGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  celula: {
    width: CELULA_SIZE,
    height: CELULA_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  celulaAtiva: {
    backgroundColor: '#111',
    borderRadius: CELULA_SIZE / 2,
  },
  celulaPassada: { opacity: 0.3 },
  celulaText: { fontSize: 14, color: '#333', fontWeight: '500' },
  celulaTextAtiva: { color: '#FFF', fontWeight: '800' },
  celulaTextPassada: { color: '#CCC' },

  // Hor?rios
  horariosGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 8 },
  horarioPill: {
    borderWidth: 1.5,
    borderColor: '#DDD',
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  horarioPillAtivo: { backgroundColor: '#111', borderColor: '#111' },
  horarioText: { fontSize: 13, color: '#333', fontWeight: '600' },
  horarioTextAtivo: { color: '#FFF' },

  // Quantidade
  quantidadeRight: { flex: 1, marginLeft: 20 },
  ingressoOpcao: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  ingressoOpcaoAtiva: { backgroundColor: '#F0F0F0' },
  ingressoText: { fontSize: 12, color: '#666' },
  ingressoTextAtivo: { color: '#111', fontWeight: '700' },

  // Rodap?
  rodape: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#EBEBEB',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 36 : 20,
  },
  rodapeLabelTotal: { fontSize: 11, color: '#999', fontWeight: '700', letterSpacing: 1 },
  rodapePreco: { fontSize: 26, fontWeight: '900', color: '#111' },
  btnProximo: {
    backgroundColor: '#111',
    borderRadius: 50,
    paddingHorizontal: 32,
    paddingVertical: 16,
  },
  btnProximoText: { color: '#FFF', fontWeight: '800', fontSize: 15 },
});