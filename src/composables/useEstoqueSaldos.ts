import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { estoqueService } from 'services/estoque.service';
import type { ListarSaldosParams, SaldoProdutoDto } from 'types/dtos/estoque.dto';
import { ref } from 'vue';

export function useEstoqueSaldos() {
  const saldos = ref<SaldoProdutoDto[]>([]);
  const carregando = ref(false);
  const total = ref(0);
  const pagina = ref(1);
  const tamanho = ref(25);
  const ultimosParams = ref<ListarSaldosParams | undefined>();
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: ListarSaldosParams): Promise<void> {
    ultimosParams.value = params;
    carregando.value = true;

    try {
      const resposta = await estoqueService.listarSaldosPaginado({
        ...params,
        pagina: pagina.value,
        tamanho: tamanho.value,
      });
      saldos.value = resposta.itens;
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
    await carregar(ultimosParams.value);
  }

  return {
    total,
    pagina,
    tamanho,
    irParaPagina,
    saldos,
    carregando,
    carregar,
  };
}
