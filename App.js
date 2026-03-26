import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const menuItems = [
  { id: '1', icon: require('./img/partidas.png'), title: 'Partidas' },
  { id: '2', icon: require('./img/treino.png'), title: 'Treinos' },
  { id: '3', icon: require('./img/taticas.png'), title: 'Táticas' },
  { id: '4', icon: require('./img/estatisticas.png'), title: 'Estatísticas' },
  { id: '5', icon: require('./img/convocacao.png'), title: 'Convocações' },
];

const contacts = [
  {
    id: 'c1',
    name: 'Hugo Souza',
    role: 'Goleiro',
    avatar: require('./img/hugo.png'),
  },
  {
    id: 'c2',
    name: 'Fagner',
    role: 'Lateral Direito',
    avatar: require('./img/fagner.png'),
  },
  {
    id: 'c3',
    name: 'Gustavo Henrique',
    role: 'Zagueiro',
    avatar: require('./img/gustavo_henrique.png'),
  },
  {
    id: 'c4',
    name: 'Cacá',
    role: 'Zagueiro',
    avatar: require('./img/caca.png'),
  },
  {
    id: 'c5',
    name: 'Matheus Bidu',
    role: 'Lateral Esquerdo',
    avatar: require('./img/bidu.png'),
  },
  {
    id: 'c6',
    name: 'Raniele',
    role: 'Volante',
    avatar: require('./img/raniele.png'),
  },
  {
    id: 'c7',
    name: 'Maycon',
    role: 'Meio-campista',
    avatar: require('./img/maycon.png'),
  },
  {
    id: 'c8',
    name: 'Rodrigo Garro',
    role: 'Meia',
    avatar: require('./img/garro.png'),
  },
  {
    id: 'c9',
    name: 'Romero',
    role: 'Ponta Direita',
    avatar: require('./img/romero.png'),
  },
  {
    id: 'c10',
    name: 'Wesley',
    role: 'Ponta Esquerda',
    avatar: require('./img/wesley.png'),
  },
  {
    id: 'c11',
    name: 'Yuri Alberto',
    role: 'Centroavante',
    avatar: require('./img/yuri.png'),
  },
];

function App() {
  let menuElements = null;
  for (let i = 0; i < menuItems.length; i++) {
    const item = menuItems[i];
    menuElements = (
      <React.Fragment key={item.id}>
        {menuElements}
        <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
          <Image source={item.icon} style={styles.menuIcon} />
          <Text style={styles.menuTitle}>{item.title}</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
        {i < menuItems.length - 1 ? <View style={styles.separator} /> : null}
      </React.Fragment>
    );
  }

  let contactElements = null;
  let i = 0;
  while (i < contacts.length) {
    const item = contacts[i];
    contactElements = (
      <React.Fragment key={item.id}>
        {contactElements}
        <TouchableOpacity style={styles.contactRow} activeOpacity={0.7}>
          <Image source={item.avatar} style={styles.avatar} />
          <View style={styles.contactInfo}>
            <Text style={styles.contactName}>{item.name}</Text>
            <Text style={styles.contactRole}>{item.role}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
        {i < contacts.length - 1 ? <View style={styles.separator} /> : null}
      </React.Fragment>
    );
    i++;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Image source={require('./img/partidas.png')} style={styles.logoImage} />
          <View>
            <Text style={styles.logoText}>MEGA</Text>
            <Text style={styles.logoTitle}>FUTEBOL CLUB</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          {menuElements}
        </View>

        <View style={styles.card}>
          {contactElements}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.bottomTab} activeOpacity={0.8}>
          <Image source={require('./img/fogo.png')} style={styles.bottomTabIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomTab} activeOpacity={0.8}>
          <Image source={require('./img/monitor.png')} style={styles.bottomTabIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomTab} activeOpacity={0.8}>
          <Image source={require('./img/contatos.png')} style={styles.bottomTabIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomTab} activeOpacity={0.8}>
          <Image source={require('./img/cifrao.png')} style={styles.bottomTabIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomTab} activeOpacity={0.8}>
          <Image source={require('./img/more.png')} style={styles.bottomTabIconMore} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  headerTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoImage: {
    width: 28,
    height: 28,
    marginRight: 10,
    resizeMode: 'contain',
  },
  logoText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.5,
    color: '#333',
  },
  logoTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000',
  },
  card: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 14,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  scrollContent: {
    paddingBottom: 96,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  menuIcon: {
    width: 18,
    height: 18,
    marginRight: 12,
    resizeMode: 'contain',
  },
  menuTitle: {
    flex: 1,
    fontSize: 16,
    color: '#222',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '700',
  },
  contactRole: {
    color: '#777',
    fontSize: 13,
    marginTop: 2,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#e8e8e8',
    marginLeft: 56,
  },
  chevron: {
    fontSize: 20,
    color: '#c1c1c1',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 64,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  bottomTab: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomTabIcon: {
    width: 24,
    height: 24,
    tintColor: '#788493',
    resizeMode: 'contain',
  },
  bottomTabIconMore: {
    width: 34,
    height: 26,
    resizeMode: 'contain',
  },
});

export default App;
