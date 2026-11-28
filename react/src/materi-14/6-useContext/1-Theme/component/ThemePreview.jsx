import { useTheme } from '../context/themeContext';

export function ThemePreview() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <p
      style={{
        padding: '16px',
        backgroundColor: isDark ? '#222' : '#eee',
      }}
    >
      Tema sekarang : {theme}
    </p>
  );
}
