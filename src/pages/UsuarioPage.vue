<template>
  <q-page class="q-pa-lg">

    <!-- BOTÓN CREAR -->
    <q-btn
      color="primary"
      label="Registrar Usuario"
      icon="person_add"
      @click="abrirModalCrear"
    />

    <!-- MODAL -->
    <q-dialog v-model="dialog">
      <q-card style="width: 500px; max-width: 90vw">

        <q-card-section>
          <div class="text-h6">
            {{ modoEdicion ? 'Editar Usuario' : 'Registro de Usuario' }}
          </div>
        </q-card-section>

        <q-card-section>
          <q-input v-model="usuario.nombre" label="Nombre" outlined class="q-mb-md" />
          <q-input v-model="usuario.correo" label="Correo" outlined class="q-mb-md" />
          <q-input v-model="usuario.contraseña" label="Contraseña" type="password" outlined class="q-mb-md" />
          <q-input v-model="usuario.telefono" label="Teléfono" outlined class="q-mb-md" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" v-close-popup />
          <q-btn color="primary" label="Guardar" @click="guardar" />
        </q-card-actions>

      </q-card>
    </q-dialog>

    <!-- TABLA -->
    <q-card class="q-mt-lg">
      <q-card-section>
        <div class="text-h6">Lista de Usuarios</div>
      </q-card-section>

      <q-table
        :rows="usuarios"
        :columns="columns"
        row-key="id_usuario"
        flat
        bordered
      >
        <template v-slot:body-cell-acciones="props">
          <q-td :props="props" class="q-gutter-sm">

            <q-btn
              icon="edit"
              color="warning"
              size="sm"
              @click="editarUsuario(props.row)"
            />

            <q-btn
              icon="delete"
              color="negative"
              size="sm"
              @click="eliminarUsuario(props.row.id_usuario)"
            />

          </q-td>
        </template>
      </q-table>
    </q-card>

  </q-page>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { Notify, Dialog } from 'quasar'
import {
  guardarUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  borrarUsuario
} from 'src/services/usuarioService'

const dialog = ref(false)
const modoEdicion = ref(false)

const usuario = reactive({
  id_usuario: null,
  nombre: '',
  correo: '',
  contraseña: '',
  telefono: ''
})

const usuarios = ref([])

const columns = [
  { name: 'id_usuario', label: 'ID', field: 'id_usuario', align: 'left' },
  { name: 'nombre', label: 'Nombre', field: 'nombre', align: 'left' },
  { name: 'correo', label: 'Correo', field: 'correo', align: 'left' },
  { name: 'telefono', label: 'Teléfono', field: 'telefono', align: 'left' },
  { name: 'acciones', label: 'Acciones', field: 'acciones', align: 'center' }
]

const cargarUsuarios = async () => {
  usuarios.value = await obtenerUsuarios()
}

onMounted(cargarUsuarios)

const abrirModalCrear = () => {
  modoEdicion.value = false
  limpiarFormulario()
  dialog.value = true
}

const editarUsuario = (row) => {
  modoEdicion.value = true
  usuario.id_usuario = row.id_usuario
  usuario.nombre = row.nombre
  usuario.correo = row.correo
  usuario.contraseña = row.contraseña
  usuario.telefono = row.telefono
  dialog.value = true
}

const guardar = async () => {
  try {
    if (modoEdicion.value) {
      await actualizarUsuario(usuario.id_usuario, usuario)
    } else {
      await guardarUsuario(usuario)
    }

    Notify.create({
      type: 'positive',
      message: modoEdicion.value ? 'Usuario actualizado' : 'Usuario creado'
    })

    dialog.value = false
    limpiarFormulario()
    await cargarUsuarios()

  } catch (error) {
    console.error(error)
    Notify.create({
      type: 'negative',
      message: 'Error en la operación'
    })
  }
}

const eliminarUsuario = async (id_usuario) => {
  if (!id_usuario) {
    console.error('ID inválido:', id_usuario)
    return
  }

  Dialog.create({
    title: 'Confirmar',
    message: '¿Seguro que deseas eliminar este usuario?',
    cancel: true,
    persistent: true
  }).onOk(async () => {
    try {
      await borrarUsuario(id_usuario)

      Notify.create({
        type: 'positive',
        message: 'Usuario eliminado'
      })

      await cargarUsuarios()

    } catch (error) {
      console.error(error)
      Notify.create({
        type: 'negative',
        message: 'Error al eliminar'
      })
    }
  })
}

const limpiarFormulario = () => {
  usuario.id_usuario = null
  usuario.nombre = ''
  usuario.correo = ''
  usuario.contraseña = ''
  usuario.telefono = ''
}
</script>