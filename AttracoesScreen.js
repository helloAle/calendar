import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  Dimensions,
  SafeAreaView,
} from 'react-native';

const { width } = Dimensions.get('window');

const ATRACOES = [
  {
    id: 1,
    nome: 'Aqu?rio',
    descricao: 'Mergulhe no mundo subaqu?tico com mais de 5.000 esp?cies marinhas.',
    preco: 'R$ 120',
    duracao: '2h',
    cor: '#0A4B6E',
    corSecundaria: '#1A8CB0',
    emoji: '??',
    tag: 'MAIS VENDIDO',
  },
  {
    id: 2,
    nome: 'Mar de Espelhos',
    descricao: 'Uma experi?ncia imersiva de ilus?es e reflexos infinitos.',
    preco: 'R$ 100',
    duracao: '1h',
    cor: '#3D1A6E',
    corSecundaria: '#8B4FD6',
    emoji: '??',
    tag: 'NOVO',
  },
  {
    id: 3,
    nome: 'Combo Duplo: Aqu?rio + Mar de Espelhos',
    descricao: 'Aproveite as duas atra??es com desconto especial.',
    preco: 'R$ 220',
    duracao: '3h',
    cor: '#1A0A0A',
    corSecundaria: '#C0392B',
    emoji: '???',
    tag: 'ECONOMIA',
  },
  {
    id: 4,
    nome: 'Zool?gico Noturno',
    descricao: 'Descubra os animais que s? aparecem durante a noite nesta visita guiada.',
    preco: 'R$ 90',
    duracao: '1h30',
    cor: '#0A2A1A',
    corSecundaria: '#27AE60',
    emoji: '??',
    tag: 'EXCLUSIVO',
  },
  {
    id: 5,
    nome: 'Museu de Ci?ncias',
    descricao: 'Experimentos interativos para toda a fam?lia em 15 salas tem?ticas.',
    preco: 'R$ 80',
    duracao: '2h30',
    cor: '#1A1A0A',
    corSecundaria: '#F39C12',
    emoji: '??',
    tag: null,
  },
];

export default function AttracoesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerSub}>BEM-VINDO AO</Text>
        <Text style={styles.headerTitle}>PARQUE CENTRAL</Text>
        <Text style={styles.headerDesc}>Escolha sua experi?ncia e agende agora</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {ATRACOES.map((atracao) => (
          <View
            key={atracao.id}
            style={[styles.card, { backgroundColor: atracao.cor }]}
          >
            {/* Tag */}
            {atracao.tag && (
              <View style={[styles.tag, { backgroundColor: atracao.corSecundaria }]}>
                <Text style={styles.tagText}>{atracao.tag}</Text>
              </View>
            )}

            {/* Emoji / ?cone */}
            <Text style={styles.cardEmoji}>{atracao.emoji}</Text>

            {/* Info */}
            <Text style={styles.cardNome}>{atracao.nome.toUpperCase()}</Text>
            <Text style={styles.cardDesc}>{atracao.descricao}</Text>

            <View style={styles.cardMeta}>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>DURA??O</Text>
                <Text style={styles.metaValue}>{atracao.duracao}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>A PARTIR DE</Text>
                <Text style={[styles.metaValue, { color: atracao.corSecundaria }]}>
                  {atracao.preco}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.btnAgendar, { backgroundColor: atracao.corSecundaria }]}
              onPress={() => navigation.navigate('Agendamento', { atracao })}
              activeOpacity={0.85}
            >
              <Text style={styles.btnAgendarText}>AGENDAR VISITA ?</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  headerSub: {
    color: '#666',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 4,
    marginBottom: 4,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 2,
  },
  headerDesc: {
    color: '#888',
    fontSize: 13,
    marginTop: 6,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 16,
  },
  tagText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  cardEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  cardNome: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 8,
  },
  cardDesc: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 20,
  },
  cardMeta: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 20,
  },
  metaItem: {},
  metaLabel: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 2,
  },
  metaValue: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  btnAgendar: {
    borderRadius: 50,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnAgendarText: {
    color: '#FFF',
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 2,
  },
});