<template>
  <agro-badge :label="rotulo" :variant="variant" />
</template>

<script setup lang="ts">
import { varianteStatus } from 'utils/status-badge';
import AgroBadge from 'components/ui/AgroBadge.vue';
import {
  PrioridadeOrdemServicoManutencao,
  StatusAtivoManutencao,
  StatusChecklistInspecao,
  StatusOrdemServicoManutencao,
  StatusPlanoManutencao,
} from 'constants/enums';
import { computed } from 'vue';

const props = defineProps<{
  valor: string;
  tipo?: 'ativo' | 'os' | 'prioridade' | 'plano' | 'checklist';
}>();

const rotulos: Record<string, string> = {
  [StatusAtivoManutencao.Operacional]: 'Operacional',
  [StatusAtivoManutencao.Manutencao]: 'Em manutenção',
  [StatusAtivoManutencao.Parado]: 'Parado',
  [StatusAtivoManutencao.Sucateado]: 'Sucateado',
  [StatusOrdemServicoManutencao.Aberta]: 'Aberta',
  [StatusOrdemServicoManutencao.EmAndamento]: 'Em andamento',
  [StatusOrdemServicoManutencao.AguardandoPeca]: 'Aguardando peça',
  [StatusOrdemServicoManutencao.Concluida]: 'Concluída',
  [StatusOrdemServicoManutencao.Cancelada]: 'Cancelada',
  [PrioridadeOrdemServicoManutencao.Baixa]: 'Baixa',
  [PrioridadeOrdemServicoManutencao.Media]: 'Média',
  [PrioridadeOrdemServicoManutencao.Alta]: 'Alta',
  [PrioridadeOrdemServicoManutencao.Critica]: 'Crítica',
  [StatusPlanoManutencao.Ok]: 'Ok',
  [StatusPlanoManutencao.Proximo]: 'Próximo',
  [StatusPlanoManutencao.Vencido]: 'Vencido',
  [StatusChecklistInspecao.Aprovado]: 'Aprovado',
  [StatusChecklistInspecao.Reprovado]: 'Reprovado',
  [StatusChecklistInspecao.AprovadoRessalvas]: 'Aprovado c/ ressalvas',
};

const rotulo = computed(() => rotulos[props.valor] ?? props.valor);

const variant = computed(() => varianteStatus(props.valor));
</script>
