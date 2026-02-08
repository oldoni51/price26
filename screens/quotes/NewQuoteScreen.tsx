import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { fetchSegments, createQuote } from '../../services/quotes.service';
import { Segment } from '../../types/quote';

export default function NewQuoteScreen({ navigation }: any) {
  const [segments, setSegments] = useState<Segment[]>([]);
  const [segmentId, setSegmentId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [region, setRegion] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSegments();
  }, []);

  async function loadSegments() {
    try {
      const data = await fetchSegments();
      setSegments(data);
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível carregar os segmentos');
    }
  }

  async function handleSubmit() {
    if (!title || !segmentId || !region) {
      Alert.alert('Atenção', 'Preencha os campos obrigatórios');
      return;
    }

    try {
      setLoading(true);

      await createQuote({
        title,
        description,
        segment_id: segmentId,
        region,
      });

      Alert.alert('Sucesso', 'Cotação criada com sucesso');
      navigation.goBack();
    } catch (err: any) {
      Alert.alert('Erro', err.message ?? 'Erro ao criar cotação');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>
        Nova Cotação
      </Text>

      <Text>Título *</Text>
      <TextInput
        placeholder="Ex: Material para obra"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 8, marginBottom: 12 }}
      />

      <Text>Segmento *</Text>
      {segments.map((segment) => (
        <TouchableOpacity
          key={segment.id}
          onPress={() => setSegmentId(segment.id)}
          style={{
            padding: 10,
            marginVertical: 4,
            backgroundColor:
              segmentId === segment.id ? '#4f46e5' : '#e5e7eb',
          }}
        >
          <Text
            style={{
              color: segmentId === segment.id ? '#fff' : '#000',
            }}
          >
            {segment.name}
          </Text>
        </TouchableOpacity>
      ))}

      <Text style={{ marginTop: 12 }}>Região *</Text>
      <TextInput
        placeholder="Ex: Florianópolis"
        value={region}
        onChangeText={setRegion}
        style={{ borderWidth: 1, padding: 8, marginBottom: 12 }}
      />

      <Text>Descrição</Text>
      <TextInput
        placeholder="Detalhes do pedido"
        value={description}
        onChangeText={setDescription}
        multiline
        style={{
          borderWidth: 1,
          padding: 8,
          height: 80,
          marginBottom: 16,
        }}
      />

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={loading}
        style={{
          backgroundColor: '#4f46e5',
          padding: 14,
          alignItems: 'center',
          borderRadius: 6,
        }}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>
            Criar Cotação
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}
