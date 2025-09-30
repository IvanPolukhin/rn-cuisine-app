import React from 'react';
import { Text, TextInput, View, useColorScheme, StyleSheet } from 'react-native';
import { InputRowProps } from './props';

const InputRow = ({ label, value, onChangeText, ...rest }: InputRowProps) => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={styles.row}>
      <Text style={[styles.lbl, { color: isDarkMode ? '#fff' : '#333' }]}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: isDarkMode ? '#1e1e1e' : '#fff',
            color: isDarkMode ? '#fff' : '#000',
          },
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={isDarkMode ? '#888' : '#aaa'}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    marginBottom: 20,
  },
  lbl: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'grey',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
  },
});

export default InputRow;
