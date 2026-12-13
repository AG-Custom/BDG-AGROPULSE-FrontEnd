import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { relatorioService } from 'services/relatorio.service';
import type {
  AlertaGerencialDto,
  DashboardKpisDto,
  DashboardParams,
  RankingUnidadeItemDto,
  VendedorPainelDto,
} from 'types/dtos/relatorio.dto';
import { ref } from 'vue';

export function useDashboard() {
  const kpis = ref<DashboardKpisDto | null>(null);
  const ranking = ref<RankingUnidadeItemDto[]>([]);
  const alertas = ref<AlertaGerencialDto[]>([]);
  const vendedores = ref<VendedorPainelDto[]>([]);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: DashboardParams = {}): Promise<void> {
    carregando.value = true;
    try {
      const painel = await relatorioService.dashboard(params);
      const [rankingUnidades, listaAlertas] = await Promise.allSettled([
        painel.paineis.rankingUnidades
          ? relatorioService.rankingUnidades({ dias: params.dias })
          : Promise.resolve([]),
        painel.paineis.alertas ? relatorioService.alertas() : Promise.resolve([]),
      ]);

      kpis.value = painel;
      ranking.value = rankingUnidades.status === 'fulfilled' ? rankingUnidades.value : [];
      alertas.value = listaAlertas.status === 'fulfilled' ? listaAlertas.value : [];
    } catch (e) {
      kpis.value = null;
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function carregarVendedores(): Promise<void> {
    try {
      vendedores.value = await relatorioService.vendedoresDashboard();
    } catch {
      vendedores.value = [];
    }
  }

  return {
    kpis,
    ranking,
    alertas,
    vendedores,
    carregando,
    carregar,
    carregarVendedores,
  };
}
