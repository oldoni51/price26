import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import {
  fetchQuoteSummary,
  fetchLatestQuotes,
} from '../../services/dashboard.service';
import { QuoteItem } from '../../types/dashboard';

export default function DashboardScreen({ navigation }: any) {
  const [summary, setSummary] = useState<Record<string, number>>({});
  const [quotes, setQuotes] = useState<QuoteItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      setLoading(true);
      const [summaryData, quotesData] = await Promise.all([
        fetchQuoteSummary(),
        fetchLatestQuotes(),
      ]);

      setSummary(summaryData);
      setQuotes(quotesData);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 16 }}>
        Dashboard
      </Text>

      {/* Cards */}
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
        <DashboardCard title="Abertas" value={summary.open ?? 0} />
        <DashboardCard title="Com Propostas" value={summary.quoted ?? 0} />
        <DashboardCard title="Fechadas" value={summary.closed ?? 0} />
      </View>

      {/* CTA */}
      <TouchableOpacity
        onPress={() => navigation.navigate('NewQuote')}
        style={{
          backgroundColor: '#4f46e5',
          padding: 14,
          borderRadius: 8,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold' }}>
          Nova Cotação
        </Text>
      </TouchableOpacity>

      {/* Últimas cotações */}
      <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8 }}>
        Últimas cotações
      </Text>

      <FlatList
        data={quotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 12,
              borderWidth: 1,
              borderRadius: 6,
              marginBottom: 8,
            }}
          >
            <Text style={{ fontWeight: 'bold' }}>{item.title}</Text>
            <Text>Status: {item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

function DashboardCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <View
      style={{
        flex: 1,
        padding: 12,
        borderRadius: 8,
        backgroundColor: '#e5e7eb',
        alignItems: 'center',
      }}
    >
      <Text style={{ fontSize: 12 }}>{title}</Text>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{value}</Text>
    </View>
  );
}
