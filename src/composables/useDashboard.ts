import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { relatorioService } from 'services/relatorio.service';
import type {
  AlertaGerencialDto,
  DashboardKpisDto,
  DashboardParams,
  RankingUnidadeItemDto,
} from 'types/dtos/relatorio.dto';
import { ref } from 'vue';

export function useDashboard() {
  const kpis = ref<DashboardKpisDto | null>(null);
  const ranking = ref<RankingUnidadeItemDto[]>([]);
  const alertas = ref<AlertaGerencialDto[]>([]);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: DashboardParams): Promise<void> {
    carregando.value = true;
    try {
      const [dashboard, rankingUnidades, listaAlertas] = await Promise.allSettled([
        relatorioService.dashboard(params),
        relatorioService.rankingUnidades(params),
        relatorioService.alertas(),
      ]);

      kpis.value = dashboard.status === 'fulfilled' ? dashboard.value : null;
      ranking.value = rankingUnidades.status === 'fulfilled' ? rankingUnidades.value : [];
      alertas.value = listaAlertas.status === 'fulfilled' ? listaAlertas.value : [];

      if (dashboard.status === 'rejected') {
        erro(mensagem(dashboard.reason));
      }
    } finally {
      carregando.value = false;
    }
  }

  return {
    kpis,
    ranking,
    alertas,
    carregando,
    carregar,
  };
}
