import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native'

type Props = {
  title: string
  onPress: () => void
  loading?: boolean
  variant?: 'primary' | 'outline' | 'black'
}

export function Button({ title, onPress, loading, variant = 'primary' }: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'outline' && styles.outline,
        variant === 'black' && styles.black,
      ]}
      onPress={onPress}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color="#FFF" />
      ) : (
        <Text
          style={[
            styles.text,
            variant === 'outline' && styles.textDark,
            variant === 'black' && styles.textLight,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: '#2563EB',
  },
  outline: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFF',
  },
  black: {
    backgroundColor: '#000',
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  textDark: {
    color: '#374151',
  },
  textLight: {
    color: '#FFF',
  },
})
