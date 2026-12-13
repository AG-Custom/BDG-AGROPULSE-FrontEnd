<template>
  <q-page class="agro-page agro-page--form-xl">
    <app-page-header titulo="Recebimento de compra" :subtitulo="subtitulo">
      <div class="acoes">
        <agro-btn
          v-if="podeEditar"
          color="primary"
          unelevated
          label="Salvar conferência"
          descricao="Atualizar quantidades conferidas"
          :loading="salvando"
          @click="salvarItens"
        />
        <agro-btn
          v-if="podeEditar"
          unelevated
          label="Divergência"
          descricao="Registrar divergência"
          @click="dialogDivergencia = true"
        />
        <agro-btn
          v-if="podeEditar"
          color="positive"
          unelevated
          label="Confirmar"
          descricao="Confirmar recebimento"
          :loading="salvando"
          @click="confirmarRecebimento"
        />
        <agro-btn
          v-if="podeEstornar"
          unelevated
          icon="undo"
          label="Estornar"
          descricao="Desfazer este recebimento confirmado"
          :loading="salvando"
          @click="estornarRecebimento"
        />
      </div>
    </app-page-header>

    <section class="agro-section detalhe">
      <agro-form-skeleton v-if="carregando && !recebimento" :campos="6" />
      <template v-else-if="recebimento">
        <RecebimentoSecaoExpansivel
          v-model="secoes.gerais"
          titulo="Dados gerais"
          :subtitulo="subtituloGerais"
        >
          <div class="row q-col-gutter-md">
            <div class="col-6 col-md-3 col-lg-2">
              <div class="text-caption">Status</div>
              <agro-badge :label="rotuloStatus(recebimento.status)" :variant="varianteStatus(recebimento.status)" />
            </div>
            <div class="col-6 col-md-3 col-lg-3">
              <div class="text-caption">Fornecedor</div>
              <div>{{ rotuloFornecedor(recebimento.fornecedorId) }}</div>
            </div>
            <div class="col-6 col-md-2 col-lg-2">
              <div class="text-caption">Origem</div>
              <div>{{ recebimento.origem }}</div>
            </div>
            <div class="col-6 col-md-2 col-lg-1">
              <div class="text-caption">NF-e</div>
              <div class="text-metric">{{ recebimento.numeroNota || '—' }}</div>
            </div>
            <div class="col-6 col-md-2 col-lg-1">
              <div class="text-caption">Série</div>
              <div class="text-metric">{{ recebimento.serie || '—' }}</div>
            </div>
            <div class="col-12 col-lg-3">
              <div class="text-caption">Chave de acesso</div>
              <div class="text-metric chave">{{ recebimento.chaveAcesso || '—' }}</div>
            </div>
            <div v-if="recebimento.motivoEstorno" class="col-12">
              <div class="text-caption">
                Estornado{{ recebimento.estornadoEm ? ` em ${formatarDataHora(recebimento.estornadoEm)}` : '' }}
              </div>
              <div>{{ recebimento.motivoEstorno }}</div>
            </div>
            <div class="col-12 col-md-6 col-lg-4">
              <q-input
                v-model="localizacaoEstoque"
                outlined
                label="Localização estoque"
                maxlength="200"
                hint="Opcional. Gravada nos lotes desta entrada"
                :disable="!podeEditar"
              />
            </div>
            <div class="col-12 col-md-6 col-lg-4 flex items-center">
              <q-toggle
                v-model="gerarLancamentosEfdContribuicoes"
                color="primary"
                label="Gerar lançamentos EFD Contribuições"
                :disable="!podeEditar"
              />
            </div>
          </div>
        </RecebimentoSecaoExpansivel>

        <RecebimentoSecaoExpansivel
          v-model="secoes.produtos"
          titulo="Produtos"
          :subtitulo="subtituloProdutos"
        >
          <p v-if="itensSemNcmCadastro.length > 0" class="aviso-fiscal">
            Cadastre o NCM desses produtos antes de confirmar. Sem esse dado, a entrada fica bloqueada.
          </p>
          <div class="itens-lista">
            <RecebimentoNfeItemCard
              v-for="(item, index) in itensForm"
              :key="item.itemId"
              v-model:item="itensForm[index]"
              :indice="index + 1"
              modo="detalhe"
              :produto-label="rotuloProduto(item.produtoId)"
              :readonly="!podeEditar"
              :mostrar-precificacao="podeEditar"
              :atualizando-fiscal="atualizandoFiscalChave === item.chave"
              @margem-change="onMargemChange(item)"
              @preco-change="onPrecoChange(item)"
              @atualizar-fiscal="atualizarFiscalCadastro(item)"
            />
          </div>
        </RecebimentoSecaoExpansivel>

        <RecebimentoSecaoExpansivel
          v-if="parcelas.length > 0 || fatura"
          v-model="secoes.pagamentos"
          titulo="Pagamentos"
          :subtitulo="subtituloPagamentos"
        >
          <RecebimentoNfePagamentosCard
            embutido
            v-model:parcelas="parcelas"
            :fatura="fatura"
            :centro-custo-opcoes="centroCustoOpcoes"
            :plano-contas-opcoes="planoContasOpcoes"
            v-model:centro-custo-id="centroCustoId"
            v-model:plano-contas="planoContas"
            :readonly="!podeEditar"
          />
        </RecebimentoSecaoExpansivel>

        <RecebimentoSecaoExpansivel
          v-if="totais"
          v-model="secoes.totais"
          titulo="Totalizadores"
          subtitulo="Totais e tributos da NF-e"
        >
          <RecebimentoNfeTotaisCard embutido v-model:totais="totais" readonly />
        </RecebimentoSecaoExpansivel>

        <RecebimentoSecaoExpansivel
          v-if="mostrarComplementar"
          v-model="secoes.complementar"
          titulo="Informações complementares"
          subtitulo="Observações da NF e da entrada"
        >
          <q-input
            v-if="informacoesComplementares"
            :model-value="informacoesComplementares"
            outlined
            readonly
            type="textarea"
            autogrow
            label="Inf. complementar da NF"
            class="q-mb-md"
          />
          <q-input
            v-if="informacoesFisco"
            :model-value="informacoesFisco"
            outlined
            readonly
            type="textarea"
            autogrow
            label="Inf. ao fisco"
            class="q-mb-md"
          />
          <q-input
            v-model="informacaoComplementarEntrada"
            outlined
            type="textarea"
            autogrow
            label="Informação complementar da entrada"
            :readonly="!podeEditar"
          />
        </RecebimentoSecaoExpansivel>

        <RecebimentoSecaoExpansivel
          v-model="secoes.divergencias"
          titulo="Divergências"
          :subtitulo="subtituloDivergencias"
        >
          <empty-state
            v-if="recebimento.divergencias.length === 0"
            titulo="Sem divergências"
            descricao="Nenhuma divergência registrada neste recebimento."
            icon="check_circle"
          />
          <q-table
            v-else
            flat
            bordered
            row-key="id"
            hide-pagination
            :rows="recebimento.divergencias"
            :columns="colunasDivergencias"
            :pagination="{ rowsPerPage: 0 }"
          />
        </RecebimentoSecaoExpansivel>
      </template>

      <div class="agro-form-actions">
        <agro-btn flat label="Voltar" descricao="Voltar" :to="{ name: 'recebimentos-compra' }" />
      </div>
    </section>

    <q-dialog v-model="dialogDivergencia" persistent>
      <q-card class="dialog">
        <q-card-section><h4 class="titulo">Registrar divergência</h4></q-card-section>
        <q-card-section class="row q-col-gutter-md">
          <div class="col-12">
            <q-input v-model="divergencia.tipo" outlined label="Tipo" />
          </div>
          <div class="col-12">
            <q-input v-model="divergencia.descricao" outlined label="Descrição" type="textarea" autogrow />
          </div>
          <div class="col-6">
            <q-input v-model="divergencia.quantidadeEsperada" outlined label="Qtd esperada" type="number" />
          </div>
          <div class="col-6">
            <q-input v-model="divergencia.quantidadeInformada" outlined label="Qtd informada" type="number" />
          </div>
        </q-card-section>
        <q-card-actions align="right">
          <agro-btn flat label="Fechar" descricao="Fechar" @click="dialogDivergencia = false" />
          <agro-btn
            color="primary"
            unelevated
            label="Registrar"
            descricao="Registrar divergência"
            :loading="salvando"
            @click="salvarDivergencia"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup lang="ts">
import { varianteStatus } from 'utils/status-badge';
import RecebimentoNfeItemCard, {
  type RecebimentoNfeItemFormModel,
} from 'components/compras/RecebimentoNfeItemCard.vue';
import RecebimentoNfePagamentosCard, {
  type ParcelaRecebimentoForm,
} from 'components/compras/RecebimentoNfePagamentosCard.vue';
import RecebimentoNfeTotaisCard from 'components/compras/RecebimentoNfeTotaisCard.vue';
import RecebimentoSecaoExpansivel from 'components/compras/RecebimentoSecaoExpansivel.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useAuth } from 'composables/useAuth';
import { useCentrosCusto } from 'composables/useCentrosCusto';
import { usePlanoContas } from 'composables/usePlanoContas';
import { useFornecedores } from 'composables/useFornecedores';
import { useNotificacao } from 'composables/useNotificacao';
import { useProdutoFiscal } from 'composables/useProdutoFiscal';
import { useProdutos } from 'composables/useProdutos';
import { useRecebimentosCompra } from 'composables/useRecebimentosCompra';
import {
  FormaPagamento,
  RecebimentoCompraStatus,
  RecebimentoCompraStatusOpcoes,
} from 'constants/enums';
import { Permissoes } from 'constants/permissoes';
import type { QTableColumn } from 'quasar';
import type {
  PreviewRecebimentoXmlFaturaDto,
  PreviewRecebimentoXmlTotaisDto,
  RecebimentoCompraDivergenciaDto,
} from 'types/dtos/compras.dto';
import { formatarDataHora, formatarMoedaParaInput, parseMascaraMoeda } from 'utils/formatters';
import { produtoSemNcmNoCadastro } from 'utils/recebimento-fiscal';
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

interface ItemForm extends RecebimentoNfeItemFormModel {
  itemId: string;
  chave: string;
}

const route = useRoute();
const router = useRouter();
const { erro } = useNotificacao();
const {
  recebimento,
  carregando,
  salvando,
  obter,
  atualizarItens,
  registrarDivergencia,
  confirmar,
  estornar,
  lembrarConversao,
  sincronizarConversoes,
  lembrarFiscal,
  invalidarFiscal,
  sincronizarDivergenciasFiscais,
} = useRecebimentosCompra();
const produtoFiscalId = ref<string | undefined>();
const { aplicarDaNota } = useProdutoFiscal(() => produtoFiscalId.value);
const { fornecedores, carregar: carregarFornecedores } = useFornecedores();
const { produtos, carregar: carregarProdutos } = useProdutos();
const { centroOpcoes: centroCustoOpcoes, carregar: carregarCentros } = useCentrosCusto();
const { contaOpcoes: planoContasOpcoes, carregar: carregarPlanoContas } = usePlanoContas();

const dialogDivergencia = ref(false);
const atualizandoFiscalChave = ref<string | null>(null);
const itensForm = ref<ItemForm[]>([]);
const parcelas = ref<ParcelaRecebimentoForm[]>([]);
const fatura = ref<PreviewRecebimentoXmlFaturaDto | null>(null);
const totais = ref<PreviewRecebimentoXmlTotaisDto | null>(null);
const informacoesComplementares = ref('');
const informacoesFisco = ref('');
const informacaoComplementarEntrada = ref('');
const centroCustoId = ref<string | null>(null);
const planoContas = ref('');
const localizacaoEstoque = ref('');
const gerarLancamentosEfdContribuicoes = ref(false);
const dadosEntradaCarregadosId = ref<string | null>(null);
const divergencia = reactive({
  tipo: 'Quantidade',
  descricao: '',
  quantidadeEsperada: '',
  quantidadeInformada: '',
});
const secoes = reactive({
  gerais: true,
  produtos: true,
  pagamentos: true,
  totais: false,
  complementar: false,
  divergencias: false,
});

const id = computed(() => route.params.id as string);
const podeEditar = computed(() => recebimento.value?.status === 'EmConferencia');
const { possuiPermissao } = useAuth();
const podeEstornar = computed(
  () =>
    recebimento.value?.status === RecebimentoCompraStatus.Confirmado &&
    possuiPermissao(Permissoes.Compras.Editar),
);
const itensSemNcmCadastro = computed(() => itensForm.value.filter(produtoSemNcmNoCadastro));
const subtituloProdutos = computed(() => {
  const base = `${itensForm.value.length} item(ns) na conferência`;
  if (itensSemNcmCadastro.value.length === 0) return base;
  return `${base} · ${itensSemNcmCadastro.value.length} sem NCM no cadastro`;
});
const subtitulo = computed(() =>
  recebimento.value ? `Status: ${rotuloStatus(recebimento.value.status)}` : 'Carregando...',
);
const subtituloGerais = computed(() => {
  const r = recebimento.value;
  if (!r) return '';
  const partes: string[] = [];
  if (r.numeroNota) partes.push(`NF ${r.numeroNota}`);
  if (r.serie) partes.push(`série ${r.serie}`);
  return partes.join(' · ') || 'Identificação do recebimento';
});
const subtituloPagamentos = computed(() => {
  if (parcelas.value.length === 0) return 'Fatura e condições de pagamento';
  return `${parcelas.value.length} parcela(s)`;
});
const subtituloDivergencias = computed(() => {
  const total = recebimento.value?.divergencias.length ?? 0;
  return total === 0 ? 'Nenhuma registrada' : `${total} registrada(s)`;
});
const mostrarComplementar = computed(
  () =>
    Boolean(informacoesComplementares.value)
    || Boolean(informacoesFisco.value)
    || Boolean(podeEditar.value)
    || informacaoComplementarEntrada.value !== '',
);

const mapaFornecedores = computed(() => {
  const m = new Map<string, string>();
  for (const f of fornecedores.value) m.set(f.id, f.razaoSocial);
  return m;
});
const mapaProdutos = computed(() => {
  const m = new Map<string, string>();
  for (const p of produtos.value) m.set(p.id, `${p.descricao}`);
  return m;
});

const colunasDivergencias: QTableColumn<RecebimentoCompraDivergenciaDto>[] = [
  { name: 'tipo', label: 'Tipo', field: 'tipo', align: 'left' },
  { name: 'descricao', label: 'Descrição', field: 'descricao', align: 'left' },
  { name: 'quantidadeEsperada', label: 'Esperada', field: 'quantidadeEsperada', align: 'right' },
  { name: 'quantidadeInformada', label: 'Informada', field: 'quantidadeInformada', align: 'right' },
];

function rotuloFornecedor(fid: string): string {
  return mapaFornecedores.value.get(fid) ?? fid;
}
function rotuloProduto(pid: string): string {
  return mapaProdutos.value.get(pid) ?? pid;
}
function rotuloStatus(status: string): string {
  return RecebimentoCompraStatusOpcoes.find((o) => o.value === status)?.label ?? status;
}

function mapearFormaPagamento(tPag: string | null | undefined): string | null {
  if (!tPag) return null;
  if (['Boleto', 'Pix', 'Dinheiro', 'Cartao', 'Transferencia', 'Cheque', 'Outros'].includes(tPag)) {
    return tPag;
  }
  switch (tPag) {
    case '01':
      return FormaPagamento.Dinheiro;
    case '15':
    case '16':
      return FormaPagamento.Boleto;
    case '17':
      return FormaPagamento.Pix;
    default:
      return FormaPagamento.Outros;
  }
}

function sincronizarDadosNfe(): void {
  const nfe = recebimento.value?.dadosNfe;
  fatura.value = nfe?.fatura ?? null;
  totais.value = nfe?.totais ?? null;
  informacoesComplementares.value = nfe?.informacoesComplementares ?? '';
  informacoesFisco.value = nfe?.informacoesFisco ?? '';
  if (!informacaoComplementarEntrada.value) {
    informacaoComplementarEntrada.value = nfe?.informacoesComplementares ?? '';
  }

  const formaPadrao = mapearFormaPagamento(
    nfe?.duplicatas?.[0]?.formaPagamento ?? nfe?.pagamentos?.[0]?.formaPagamento,
  );

  parcelas.value = (nfe?.duplicatas ?? []).map((d) => ({
    chave: crypto.randomUUID(),
    numero: d.numero ?? '',
    vencimento: d.vencimento,
    valor: formatarMoedaParaInput(d.valor),
    formaPagamento: mapearFormaPagamento(d.formaPagamento) ?? formaPadrao,
    centroCustoId: d.centroCustoId ?? null,
    planoContas: d.planoContas ?? '',
  }));
}

function sincronizarItens(): void {
  const entradaXml = recebimento.value?.origem === 'Xml';
  const nfeItens = recebimento.value?.dadosNfe?.itens ?? [];
  itensForm.value = (recebimento.value?.itens ?? []).map((item, index) => {
    const nfe = nfeItens.find((candidato) => candidato.codigoProdutoXml === item.codigoProdutoXml)
      ?? nfeItens[index];
    const produto = produtos.value.find((p) => p.id === item.produtoId);
    // Preço é por unidade de estoque: usa o custo convertido pelo backend (ex.: R$ 400/CX → R$ 20/L).
    const custo = custoEstoqueDoItem(nfe, item);
    const margem = produto?.margemMinimaPercentual ?? null;
    const preco =
      produto?.precoVenda
      ?? (margem != null ? custo * (1 + margem / 100) : custo);

    return {
      itemId: item.id,
      chave: item.id,
      produtoId: item.produtoId,
      codigoProdutoXml: item.codigoProdutoXml ?? nfe?.codigoProdutoXml ?? '',
      descricaoProdutoXml: nfe?.descricaoProdutoXml ?? '',
      ncm: nfe?.ncm ?? '',
      cest: nfe?.cest ?? '',
      cfop: nfe?.cfop ?? '',
      unidade: nfe?.unidade ?? '',
      unidadeMedidaId: nfe?.unidadeMedidaId ?? '',
      ean: nfe?.ean ?? '',
      origem: nfe?.tributacao?.origem ?? '',
      cstIcms: nfe?.tributacao?.cstIcms ?? '',
      csosn: nfe?.tributacao?.csosn ?? '',
      baseIcms: nfe?.tributacao?.baseIcms ?? null,
      aliquotaIcms: nfe?.tributacao?.aliquotaIcms ?? null,
      valorIcms: nfe?.tributacao?.valorIcms ?? null,
      valorIcmsDesonerado: nfe?.tributacao?.valorIcmsDesonerado ?? null,
      cstIpi: nfe?.tributacao?.cstIpi ?? '',
      valorIpi: nfe?.tributacao?.valorIpi ?? null,
      cstPis: nfe?.tributacao?.cstPis ?? '',
      cstCofins: nfe?.tributacao?.cstCofins ?? '',
      baseDifal: nfe?.tributacao?.baseDifal ?? null,
      valorDifal: nfe?.tributacao?.valorDifal ?? null,
      valorTotal: nfe?.valorTotal ?? null,
      informacaoAdicional: nfe?.informacaoAdicional ?? '',
      quantidadeNota: String(item.quantidadeNota),
      quantidadeRecebida: String(item.quantidadeRecebida),
      custoUnitario: formatarMoedaParaInput(item.custoUnitario),
      fatorDivisaoNfe: entradaXml ? (nfe?.fatorDivisaoNfe ?? 1) : 1,
      quantidadeEstoque: entradaXml
        ? nfe && nfe.produtoId === item.produtoId && nfe.quantidade === item.quantidadeRecebida
          ? nfe.quantidadeEstoque
          : null
        : item.quantidadeRecebida,
      custoUnitarioEstoque: entradaXml
        ? nfe && nfe.produtoId === item.produtoId && nfe.quantidade === item.quantidadeRecebida
          ? nfe.custoUnitarioEstoque
          : null
        : item.custoUnitario,
      marcaXml: nfe?.marcaXml ?? '',
      divergenciasFiscais:
        nfe && nfe.produtoId === item.produtoId ? (nfe.divergenciasFiscais ?? []) : [],
      numeroLote: item.numeroLote ?? '',
      dataValidade: item.dataValidade ?? '',
      tipoCusto: null,
      margemLucro: margem != null ? String(margem) : '',
      precoVenda: formatarMoedaParaInput(preco),
    };
  });

  for (const item of itensForm.value) {
    if (item.quantidadeEstoque == null) {
      continue;
    }
    lembrarConversao(
      item.chave,
      item.produtoId,
      Number(item.quantidadeRecebida),
      parseMascaraMoeda(item.custoUnitario) ?? 0,
    );
  }

  for (const item of itensForm.value) {
    lembrarFiscal(item);
  }
}

async function atualizarFiscalCadastro(item: ItemForm): Promise<void> {
  produtoFiscalId.value = item.produtoId;
  atualizandoFiscalChave.value = item.chave;
  try {
    const ok = await aplicarDaNota({
      ncm: item.ncm,
      cest: item.cest,
      origem: item.origem,
      cstIcms: item.cstIcms,
      csosn: item.csosn,
      aliquotaIcms: item.aliquotaIcms,
      campos: item.divergenciasFiscais.map((diferenca) => diferenca.campo),
    });
    if (!ok) return;
    invalidarFiscal(item.chave);
    await sincronizarDivergenciasFiscais([item]);
    lembrarFiscal(item);
  } finally {
    atualizandoFiscalChave.value = null;
  }
}

function custoEstoqueDoItem(
  nfe: { produtoId?: string | null; quantidade: number; custoUnitarioEstoque: number } | undefined,
  item: { produtoId: string; quantidadeRecebida: number; custoUnitario: number },
): number {
  if (recebimento.value?.origem !== 'Xml') return item.custoUnitario;
  return nfe && nfe.produtoId === item.produtoId && nfe.quantidade === item.quantidadeRecebida
    ? nfe.custoUnitarioEstoque
    : item.custoUnitario;
}

/** Custo por unidade de estoque (vem do backend); o custo da nota só vale quando não há conversão. */
function custoBasePreco(item: ItemForm): number {
  return item.custoUnitarioEstoque ?? parseMascaraMoeda(item.custoUnitario) ?? 0;
}

function onMargemChange(item: ItemForm): void {
  const custo = custoBasePreco(item);
  const margem = Number(item.margemLucro);
  if (!Number.isFinite(margem) || custo <= 0) return;
  item.precoVenda = formatarMoedaParaInput(custo * (1 + margem / 100));
}

function onPrecoChange(item: ItemForm): void {
  const custo = custoBasePreco(item);
  const preco = parseMascaraMoeda(item.precoVenda) ?? 0;
  if (custo <= 0 || preco <= 0) return;
  item.margemLucro = String((((preco / custo) - 1) * 100).toFixed(2));
}

watch(recebimento, (atual) => {
  sincronizarItens();
  sincronizarDadosNfe();
  if (atual && dadosEntradaCarregadosId.value !== atual.id) {
    localizacaoEstoque.value = atual.localizacaoEstoque ?? '';
    gerarLancamentosEfdContribuicoes.value = Boolean(atual.gerarLancamentosEfdContribuicoes);
    dadosEntradaCarregadosId.value = atual.id;
  }
}, { immediate: true });

watch(produtos, sincronizarItens);

let conversaoTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () =>
    itensForm.value
      .map((item) => `${item.chave}|${item.produtoId}|${item.quantidadeRecebida}|${item.custoUnitario}`)
      .join(';'),
  () => {
    if (recebimento.value?.origem !== 'Xml') {
      return;
    }
    clearTimeout(conversaoTimer);
    conversaoTimer = setTimeout(() => {
      void sincronizarConversoes(itensForm.value);
    }, 400);
  },
);

let fiscalTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () =>
    itensForm.value
      .map(
        (item) =>
          `${item.chave}|${item.produtoId}|${item.ncm}|${item.cest}|${item.origem}|${item.cstIcms}|${item.csosn}|${item.aliquotaIcms}`,
      )
      .join(';'),
  () => {
    if (recebimento.value?.origem !== 'Xml') {
      return;
    }
    clearTimeout(fiscalTimer);
    fiscalTimer = setTimeout(() => {
      void sincronizarDivergenciasFiscais(itensForm.value);
    }, 400);
  },
);

async function salvarItens(): Promise<void> {
  await atualizarItens(id.value, {
    itens: itensForm.value.map((item) => ({
      itemId: item.itemId,
      quantidadeRecebida: Number(item.quantidadeRecebida),
      numeroLote: item.numeroLote.trim() || null,
      dataValidade: item.dataValidade || null,
      custoUnitario: parseMascaraMoeda(item.custoUnitario) ?? 0,
    })),
  });
}

async function salvarDivergencia(): Promise<void> {
  const ok = await registrarDivergencia(id.value, {
    tipo: divergencia.tipo.trim() || 'Quantidade',
    descricao: divergencia.descricao.trim(),
    quantidadeEsperada: divergencia.quantidadeEsperada
      ? Number(divergencia.quantidadeEsperada)
      : null,
    quantidadeInformada: divergencia.quantidadeInformada
      ? Number(divergencia.quantidadeInformada)
      : null,
  });
  if (ok) dialogDivergencia.value = false;
}

async function estornarRecebimento(): Promise<void> {
  await estornar(id.value);
}

async function confirmarRecebimento(): Promise<void> {
  if (itensSemNcmCadastro.value.length > 0) {
    erro('Cadastre o NCM dos produtos antes de confirmar o recebimento.');
    return;
  }

  await salvarItens();
  await confirmar(id.value, {
    duplicatas: parcelas.value.map((p) => ({
      numero: p.numero.trim() || null,
      vencimento: p.vencimento,
      valor: parseMascaraMoeda(p.valor) ?? 0,
      formaPagamento: p.formaPagamento,
      centroCustoId: p.centroCustoId ?? centroCustoId.value,
      planoContas: p.planoContas.trim() || planoContas.value,
    })),
    precificacoes: itensForm.value
      .filter((i) => i.precoVenda || i.margemLucro || i.tipoCusto)
      .map((i) => ({
        produtoId: i.produtoId,
        tipoCusto: i.tipoCusto,
        custoUnitario: custoBasePreco(i),
        margemLucroPercentual: i.margemLucro ? Number(i.margemLucro) : null,
        precoVenda: parseMascaraMoeda(i.precoVenda),
      })),
    informacaoComplementarEntrada: informacaoComplementarEntrada.value.trim() || null,
    centroCustoId: centroCustoId.value,
    planoContas: planoContas.value.trim() || null,
    localizacaoEstoque: localizacaoEstoque.value.trim() || null,
    gerarLancamentosEfdContribuicoes: gerarLancamentosEfdContribuicoes.value,
  });
}

onMounted(async () => {
  void carregarFornecedores();
  void carregarProdutos();
  void carregarCentros();
  void carregarPlanoContas();
  const ok = await obter(id.value);
  if (!ok) await router.replace({ name: 'recebimentos-compra' });
});
</script>

<style scoped>
.detalhe {
  display: grid;
  gap: var(--spacing-4);
}
.acoes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}
.aviso-fiscal {
  margin: 0 0 var(--spacing-4);
  padding: var(--spacing-4);
  border: var(--border-width-thin) solid var(--color-warning-500);
  border-left: var(--border-width-accent) solid var(--color-warning-500);
  border-radius: var(--radius-md);
  background: var(--color-warning-50);
  color: var(--color-warning-700);
}

.itens-lista {
  display: grid;
  gap: var(--spacing-4);
}
.chave {
  word-break: break-all;
}
.titulo {
  margin: 0 0 var(--spacing-3);
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.dialog {
  min-width: min(440px, 90vw);
}
</style>
