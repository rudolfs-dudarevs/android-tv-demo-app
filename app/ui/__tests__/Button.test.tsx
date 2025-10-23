import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '@ui/button';

test('Button shows label and triggers onPress', () => {
  const onPress = jest.fn();
  const { getByText } = render(
    <Button label="Play" onPress={onPress} isFocused={true} />,
  );
  const btn = getByText('Play');
  fireEvent.press(btn);
  expect(onPress).toHaveBeenCalledTimes(1);
});
