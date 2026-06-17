import api from 'src/boot/axios'

/* =========================
   CREAR USUARIO
========================= */
export const guardarUsuario = async (usuario) => {
  const res = await api.post('/usuario', usuario)
  return res.data
}

/* =========================
   OBTENER USUARIOS
========================= */
export const obtenerUsuarios = async () => {
  const res = await api.get('/usuario')
  return res.data
}

/* =========================
   ACTUALIZAR USUARIO
========================= */
export const actualizarUsuario = async (id_usuario, usuario) => {
  const res = await api.put(`/usuario/${id_usuario}`, usuario)
  return res.data
}

/* =========================
   ELIMINAR USUARIO (CORREGIDO)
========================= */
export const borrarUsuario = async (id_usuario) => {
  if (!id_usuario) {
    console.error('❌ ID de usuario no válido:', id_usuario)
    return
  }

  const res = await api.delete(`/usuario/${id_usuario}`)
  return res.data
}