import { useAuth } from 'composables/useAuth';
import { PerfilUsuario } from 'constants/enums';
import { computed } from 'vue';

export function usePerfilAtual() {
  const { usuario } = useAuth();

  const perfil = computed(() => usuario.value?.perfil ?? null);

  const ehVendedor = computed(() => perfil.value === PerfilUsuario.Vendedor);

  const carteiraRestrita = computed(() => ehVendedor.value);

  const podeDefinirLimiteCredito = computed(
    () =>
      perfil.value === PerfilUsuario.Gerente ||
      perfil.value === PerfilUsuario.Diretor ||
      perfil.value === PerfilUsuario.Administrador,
  );

  return {
    usuario,
    perfil,
    ehVendedor,
    carteiraRestrita,
    podeDefinirLimiteCredito,
  };
}
