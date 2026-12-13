import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { safrasService } from 'services/safras.service';
import type { AgendaVisitasDto } from 'types/dtos/safras.dto';
import { ref } from 'vue';

/** Agenda de visitas do usuário logado (atrasadas e próximas), já separada pelo back. */
export function useAgendaVisitas() {
  const agenda = ref<AgendaVisitasDto | null>(null);
  const carregando = ref(false);
  const salvandoId = ref<string | null>(null);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(dias?: number, vendedorUsuarioId?: string | null): Promise<void> {
    carregando.value = true;
    try {
      agenda.value = await safrasService.minhaAgendaVisitas(dias, vendedorUsuarioId);
    } catch (e) {
      erro(mensagem(e));
      agenda.value = null;
    } finally {
      carregando.value = false;
    }
  }

  async function marcarRealizada(id: string): Promise<void> {
    salvandoId.value = id;
    try {
      await safrasService.marcarVisitaRealizada(id);
      sucesso('Visita marcada como realizada.');
      await carregar(agenda.value?.diasAntecedencia);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      salvandoId.value = null;
    }
  }

  return { agenda, carregando, salvandoId, carregar, marcarRealizada };
}
