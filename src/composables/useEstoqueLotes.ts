import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { estoqueService } from 'services/estoque.service';
import type { GarantirLoteProdutoPayload, ListarLotesParams, LoteDto } from 'types/dtos/estoque.dto';
import type { GenealogiaLoteDto } from 'types/dtos/producao.dto';
import { ref } from 'vue';

export function useEstoqueLotes() {
  const lotes = ref<LoteDto[]>([]);
  const genealogia = ref<GenealogiaLoteDto | null>(null);
  const carregando = ref(false);
  const total = ref(0);
  const pagina = ref(1);
  const tamanho = ref(25);
  const ultimosParams = ref<ListarLotesParams | undefined>();
  const carregandoGenealogia = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: ListarLotesParams): Promise<void> {
    carregando.value = true;

    try {
      lotes.value = await estoqueService.listarLotes(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function carregarPagina(params?: ListarLotesParams): Promise<void> {
    ultimosParams.value = params;
    carregando.value = true;

    try {
      const resposta = await estoqueService.listarLotesPaginado({
        ...params,
        pagina: pagina.value,
        tamanho: tamanho.value,
      });
      lotes.value = resposta.itens;
      total.value = resposta.total;
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function irParaPagina(novaPagina: number, novoTamanho: number): Promise<void> {
    pagina.value = novaPagina;
    tamanho.value = novoTamanho;
    await carregarPagina(ultimosParams.value);
  }

  async function garantirLote(payload: GarantirLoteProdutoPayload): Promise<LoteDto | null> {
    try {
      return await estoqueService.garantirLote(payload);
    } catch (e) {
      erro(mensagem(e));
      return null;
    }
  }

  async function obterGenealogia(loteId: string): Promise<boolean> {
    carregandoGenealogia.value = true;
    try {
      genealogia.value = await estoqueService.obterGenealogiaLote(loteId);
      return true;
    } catch (e) {
      erro(mensagem(e));
      genealogia.value = null;
      return false;
    } finally {
      carregandoGenealogia.value = false;
    }
  }

  return {
    lotes,
    genealogia,
    carregando,
    carregandoGenealogia,
    carregar,
    carregarPagina,
    irParaPagina,
    total,
    pagina,
    tamanho,
    garantirLote,
    obterGenealogia,
  };
}
