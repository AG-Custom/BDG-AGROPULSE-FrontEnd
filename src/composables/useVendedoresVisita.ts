import { usePerfilAtual } from 'composables/usePerfilAtual';
import { useUsuarios } from 'composables/useUsuarios';
import { isPerfilCarteiraVendedor, UsuarioStatus } from 'constants/enums';
import { computed } from 'vue';

/**
 * Vendedor responsável pela visita. Vendedor e consultor (carteira restrita) só trabalham com as próprias
 * visitas: o back força o próprio usuário, então não carregamos a lista de usuários para eles.
 */
export function useVendedoresVisita() {
  const { usuario, carteiraRestrita } = usePerfilAtual();
  const { usuarios, carregando, carregar, nomeCompleto } = useUsuarios();

  const usuarioId = computed(() => usuario.value?.id ?? '');

  const vendedorOpcoes = computed(() =>
    usuarios.value
      .filter(
        (u) =>
          u.status === UsuarioStatus.Ativo &&
          (isPerfilCarteiraVendedor(u.perfil) || u.id === usuarioId.value),
      )
      .map((u) => ({ label: nomeCompleto(u), value: u.id })),
  );

  const mapaVendedores = computed(() => {
    const mapa = new Map<string, string>();
    for (const u of usuarios.value) mapa.set(u.id, nomeCompleto(u));
    if (usuario.value) mapa.set(usuario.value.id, usuario.value.nome);
    return mapa;
  });

  function nomeVendedor(id: string | null | undefined): string {
    if (!id) return '—';
    return mapaVendedores.value.get(id) ?? '—';
  }

  async function carregarVendedores(): Promise<void> {
    if (!carteiraRestrita.value) await carregar();
  }

  return {
    usuarioId,
    carteiraRestrita,
    vendedorOpcoes,
    carregandoVendedores: carregando,
    carregarVendedores,
    nomeVendedor,
  };
}
