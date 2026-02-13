import { useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import * as DocumentPicker from 'expo-document-picker';
import { supabase } from '../../services/supabase';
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
  const [file, setFile] = useState<any>(null);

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

  async function handlePickFile() {
  const result = await DocumentPicker.getDocumentAsync({
    type: '*/*',
  });

  if (result.canceled) return;

  setFile(result.assets[0]);
  }

  async function handleSubmit() {
    console.log('BOTÃO CLICADO');
    if (!title || !segmentId || !region) {
      Alert.alert('Atenção', 'Preencha os campos obrigatórios');
      return;
    }

    try {
      setLoading(true);

      let fileUrl = null;

  if (file) {
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;

    const response = await fetch(file.uri);
    const blob = await response.blob();

    const { error: uploadError } = await supabase.storage
      .from('quotes')
      .upload(fileName, blob);

    if (uploadError) throw uploadError;

    fileUrl = fileName;
    }

      await createQuote({
        title,
        description,
        segment_id: segmentId,
        region,
        attachment_url: fileUrl,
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
      <View style={{ borderWidth: 1, marginBottom: 12 }}>
      <Picker
        selectedValue={segmentId}
        onValueChange={(itemValue) => setSegmentId(itemValue)}
      >
      <Picker.Item label="Selecione um segmento" value="" />
      {segments.map((segment) => (
      <Picker.Item
        key={segment.id}
        label={segment.name}
        value={segment.id}
      />
      ))}
      </Picker>
      </View>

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
        onPress={handlePickFile}
        style={{
        borderWidth: 1,
        padding: 10,
        marginBottom: 12,
        borderRadius: 6,
        }}
      >
      <Text>{file ? file.name : 'Anexar arquivo'}</Text>
      </TouchableOpacity>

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
