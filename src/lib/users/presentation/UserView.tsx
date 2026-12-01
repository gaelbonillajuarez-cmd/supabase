// Importa el cliente configurado de Supabase para consultar y escuchar la sesión
import { supabase } from '@/lib/supabase'
// Importa hooks de React para manejar estados locales y efectos del ciclo de vida
import { useEffect, useState } from 'react'
// Importa View para envolver la interfaz en React Native
import { View } from 'react-native'

// Importa el formulario de inicio de sesión / registro cuando no hay usuario autenticado
import Account from '../infraestructure/presentation/account'
import Auth from '../infraestructure/presentation/components/Auth'
// Importa la barra inferior de pestañas (ajusta la ruta si está en otro lado)


// Componente UserView: controla la sesión de Supabase y alterna entre Auth y la app autenticada
export function UserView() {
  // Guarda el ID del usuario activo en Supabase, o null si no ha iniciado sesión
  const [userId, setUserId] = useState<string | null>(null)
  // Guarda el correo del usuario activo para reutilizarlo si se necesita
  const [email, setEmail] = useState<string | undefined>(undefined)

  useEffect(() => {
    // 1. Consulta si ya existe una sesión guardada al abrir la pantalla
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserId(session.user.id)
        setEmail(session.user.email)
      }
    })

    // 2. Escucha cambios en tiempo real (login, logout o refresco de token)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserId(session.user.id)
        setEmail(session.user.email)
      } else {
        setUserId(null)
        setEmail(undefined)
      }
    })

    // 3. Cancela la suscripción al desmontar para evitar fugas de memoria
    return () => {
      subscription.unsubscribe()
    }
  }, [])

  return (
    <View style={{ flex: 1 }}>
      {/* Si hay sesión activa (userId), muestra las pestañas; si no, muestra el login Auth */}
      {userId ? <Account userId={''}/> : <Auth />}
    </View>
  )
}