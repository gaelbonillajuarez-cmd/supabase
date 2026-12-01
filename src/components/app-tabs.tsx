// Importamos NativeTabs desde expo-router para la barra de pestañas nativa
import { NativeTabs } from 'expo-router/native-tabs';
// Importamos useColorScheme para detectar si el dispositivo está en modo claro u oscuro
import { useColorScheme } from 'react-native';

// Importamos los colores definidos en las constantes del tema
import { Colors } from '@/constants/theme';

export default function AppTabs() {
  // Detecta el esquema de color actual ('light' o 'dark')
  const colorScheme = useColorScheme();
  // Selecciona el objeto de colores correspondiente (con respaldo a 'light' si es null)
  const colors = Colors[colorScheme ?? 'light'];
  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}
    >
      {/* Pestaña 1: Inicio -> navega a la ruta index (src/app/index.tsx) */}
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Inicio</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* Pestaña 2: Galería -> navega a la ruta gallery (src/app/gallery.tsx -> GalleryView) */}
      <NativeTabs.Trigger name="gallery">
        <NativeTabs.Trigger.Label>Galería</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* Pestaña 3: Notas -> navega a la ruta notes (src/app/notes.tsx -> NotesView) */}
      <NativeTabs.Trigger name="notes">
        <NativeTabs.Trigger.Label>Notas</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}