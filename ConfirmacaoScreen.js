import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';

export default function ConfirmacaoScreen({ route, navigation }) {
  const { atracao, data, horario, ingresso, total } = route.params;

  return (
    <View style={styles.container}>
      <View style={[styles.topoBanner, { backgroundColor: atracao.corSecundaria }]}>
        <Text style={styles.checkEmoji}>?</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.titulo}>RESERVA CONFIRMADA!</Text>
        <Text style={styles.subtitulo}>Seu agendamento foi realizado com sucesso.</Text>

        <View style={styles.card}>
          <Text style={styles.cardEmoji}>{atracao.emoji}</Text>
          <Text style={styles.cardNome}>{atracao.nome.toUpperCase()}</Text>

          <View style={styles.divider} />

          <Row label="Data" value={data} />
          <Row label="Hor?rio" value={horario} />
          <Row label="Ingresso" value={ingresso} />
          <Row label="Total Pago" value={total} destaque />
        </View>

        <TouchableOpacity
          style={styles.btnVoltar}
          onPress={() => navigation.navigate('Atracoes')}
        >
          <Text style={styles.btnVoltarText}>VOLTAR PARA ATRA??ES</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Row({ label, value, destaque }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, destaque && styles.rowValueDestaque]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  topoBanner: {
    height: 140,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 20,
  },
  checkEmoji: { fontSize: 48 },
  content: { flex: 1, padding: 24 },
  titulo: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111',
    letterSpacing: 1,
    marginBottom: 6,
  },
  subtitulo: { fontSize: 13, color: '#666', marginBottom: 24 },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardEmoji: { fontSize: 32, marginBottom: 8 },
  cardNome: { fontSize: 15, fontWeight: '900', color: '#111', letterSpacing: 0.5, marginBottom: 16 },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginBottom: 16 },

  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  rowLabel: { fontSize: 13, color: '#999' },
  rowValue: { fontSize: 13, fontWeight: '700', color: '#333' },
  rowValueDestaque: { color: '#111', fontSize: 16, fontWeight: '900' },

  btnVoltar: {
    backgroundColor: '#111',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnVoltarText: { color: '#FFF', fontWeight: '900', fontSize: 13, letterSpacing: 2 },
});