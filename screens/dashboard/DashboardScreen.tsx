import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useAuth } from '../../contexts/AuthContext'
import { getMyQuotes } from '../../services/quotes.service'

export default function DashboardScreen() {
  const navigation = useNavigation<any>()
  const { user } = useAuth()
  console.log('DASHBOARD → user:', user)
  const [quotes, setQuotes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  async function load() {
    if (!user) {
      setLoading(false)
      return
    }

    try {
      const data = await getMyQuotes(user.id)
      console.log('DASHBOARD → quotes retornadas:', data)
      setQuotes(data ?? [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }
  
  load()
  }, [user])

  if (loading) {
    return (
      <View style={styles.loading}>
        <Text>Carregando...</Text>
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Bem-vindo de volta,</Text>
          <Text style={styles.username}>Comprador</Text>
        </View>
        <View style={styles.notification}>
          <Text>🔔</Text>
          <View style={styles.dot} />
        </View>
      </View>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
        {['Todos', 'Em Aberto', 'Respondido', 'Finalizado'].map((tab, idx) => (
          <View
            key={tab}
            style={[styles.tab, idx === 0 && styles.tabActive]}
          >
            <Text style={[styles.tabText, idx === 0 && styles.tabTextActive]}>
              {tab}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* CTA */}
      <View style={styles.ctaCard}>
        <Text style={styles.ctaTitle}>Precisa de algo novo?</Text>
        <Text style={styles.ctaText}>
          Inicie uma cotação em segundos e receba propostas.
        </Text>

        <Pressable
          style={styles.ctaButton}
          onPress={() => navigation.navigate('NewQuote')}
        >
          <Text style={styles.ctaButtonText}>+ Criar Novo Pedido</Text>
        </Pressable>
      </View>

      {/* Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Pedidos Recentes</Text>
        <Text style={styles.link}>Ver todos</Text>
      </View>

      {/* Orders */}
      {quotes.map(order => (
        <Pressable
          key={order.id}
          style={styles.card}
          onPress={() => navigation.navigate('QuoteDetail', { id: order.id })}
        >
          <View style={styles.cardTop}>
            <View style={styles.cardInfo}>
              <View
                style={[
                  styles.status,
                  order.status === 'Respondido'
                    ? styles.statusRespondido
                    : styles.statusAberto,
                ]}
              >
                <Text style={styles.statusText}>{order.status}</Text>
              </View>
              <Text style={styles.cardTitle}>{order.title}</Text>
              <Text style={styles.cardSub}>Pedido {order.id}</Text>
            </View>

            <Image source={{ uri: order.imageUrl }} style={styles.image} />
          </View>

          <View style={styles.cardBottom}>
            <Text style={styles.cardMeta}>
              {order.proposalCount
                ? `${order.proposalCount} novas propostas`
                : 'Aguardando fornecedores'}
            </Text>
            <Text style={styles.link}>Ver detalhes ›</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fb',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcome: {
    color: '#666',
  },
  username: {
    fontSize: 22,
    fontWeight: '800',
  },
  notification: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#eef1f7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'red',
  },
  tabs: {
    marginBottom: 20,
  },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#eaeef6',
    borderRadius: 20,
    marginRight: 8,
  },
  tabActive: {
    backgroundColor: '#2f6bff',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#555',
  },
  tabTextActive: {
    color: '#fff',
  },
  ctaCard: {
    backgroundColor: '#2f6bff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  ctaTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
  },
  ctaText: {
    color: '#dbe5ff',
    marginBottom: 16,
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  ctaButtonText: {
    color: '#2f6bff',
    fontWeight: '800',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  link: {
    color: '#2f6bff',
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardInfo: {
    flex: 1,
    paddingRight: 12,
  },
  status: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 6,
  },
  statusRespondido: {
    backgroundColor: '#e6f0ff',
  },
  statusAberto: {
    backgroundColor: '#fff4e5',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },
  cardTitle: {
    fontWeight: '700',
    marginBottom: 2,
  },
  cardSub: {
    fontSize: 12,
    color: '#777',
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  cardBottom: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardMeta: {
    fontSize: 12,
    color: '#555',
  },
  loading: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  },

})
