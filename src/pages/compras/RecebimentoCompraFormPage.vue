<template>
  <q-page class="agro-page agro-page--form-fluid">
    <app-page-header
      titulo="Novo recebimento"
      subtitulo="Importe o XML da NF-e ou registre manualmente."
    />

    <section class="agro-section form-grid">
      <RecebimentoSecaoExpansivel
        v-model="secoes.xml"
        titulo="XML da NF-e"
        subtitulo="Importe o arquivo para preencher dados, produtos e pagamentos"
      >
        <q-file
          v-model="arquivoXml"
          outlined
          label="Arquivo XML"
          accept=".xml,text/xml,application/xml"
          clearable
          :disable="salvando"
          @update:model-value="onArquivoXmlSelecionado"
        >
          <template #prepend>
            <q-icon name="upload_file" />
          </template>
        </q-file>
      </RecebimentoSecaoExpansivel>

      <q-form greedy class="agro-formulario form-grid" @submit.prevent="salvar">
        <RecebimentoSecaoExpansivel
          v-model="secoes.gerais"
          titulo="Dados gerais"
          :subtitulo="subtituloGerais"
        >
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6 col-lg-4">
              <agro-select-cadastro
                v-model="fornecedorId"
                entidade="fornecedor"
                label="Fornecedor"
                :options="fornecedorOpcoes"
                :rules="[obrigatorio]"
                @atualizar="carregarFornecedores({ ativo: true })"
              />
            </div>
            <div class="col-12 col-md-6 col-lg-4">
              <q-input
                v-model="pedidoCompraId"
                outlined
                label="Pedido de compra (opcional)"
                readonly
                hint="Preenchido quando originado de um pedido"
              />
            </div>
            <div class="col-12 col-md-6 col-lg-4">
              <q-input v-model="chaveAcesso" outlined label="Chave de acesso" />
            </div>
            <div class="col-12 col-sm-6 col-md-4 col-lg-2">
              <q-input v-model="numeroNota" outlined label="Número da nota" />
            </div>
            <div class="col-12 col-sm-6 col-md-4 col-lg-2">
              <q-input v-model="serie" outlined label="Série" />
            </div>
            <div class="col-12 col-md-6 col-lg-4">
              <q-input v-model="naturezaOperacao" outlined label="Natureza da operação" />
            </div>
            <div class="col-12 col-md-6 col-lg-4">
              <q-input
                v-model="dataEmissao"
                outlined
                type="date"
                label="Data de emissão"
              />
            </div>
            <div class="col-12 col-md-6 col-lg-4">
              <q-input
                v-model="localizacaoEstoque"
                outlined
                label="Localização estoque"
                maxlength="200"
                hint="Opcional. Gravada nos lotes desta entrada"
              />
            </div>
            <div class="col-12 col-md-6 col-lg-4 flex items-center">
              <q-toggle
                v-model="gerarLancamentosEfdContribuicoes"
                color="primary"
                label="Gerar lançamentos EFD Contribuições"
              />
            </div>
          </div>

          <div v-if="fornecedorNaoCadastrado" class="banner-faltantes" role="status">
            <div class="banner-faltantes__titulo">Fornecedor do XML não cadastrado nesta unidade</div>
            <p class="banner-faltantes__texto">
              {{ rotuloEmitente }} — cadastre para continuar o recebimento.
            </p>
            <agro-btn
              flat
              dense
              color="warning"
              label="Cadastrar fornecedor"
              descricao="Cadastrar fornecedor do XML"
              @click="dialogFornecedorAberto = true"
            />
          </div>
        </RecebimentoSecaoExpansivel>

        <RecebimentoSecaoExpansivel
          v-model="secoes.produtos"
          titulo="Produtos"
          :subtitulo="subtituloProdutos"
        >
          <RecebimentoItensSection
            v-model:itens="itens"
            :produto-opcoes="produtoOpcoes"
            @cadastrar="abrirCadastroRapido"
            @atualizar-produtos="carregarProdutos({ ativo: true })"
          />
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
          />
        </RecebimentoSecaoExpansivel>

        <RecebimentoSecaoExpansivel
          v-if="totais"
          v-model="secoes.totais"
          titulo="Totalizadores"
          subtitulo="Totais e tributos da NF-e"
        >
          <RecebimentoNfeTotaisCard embutido v-model:totais="totais" />
        </RecebimentoSecaoExpansivel>

        <RecebimentoSecaoExpansivel
          v-model="secoes.complementar"
          titulo="Informações complementares"
          subtitulo="Texto da NF-e e observação da entrada"
        >
          <div class="complementar">
            <div class="complementar__bloco">
              <h4 class="complementar__titulo">Texto da NF-e</h4>
              <p class="complementar__hint">Preenchido pelo XML — pode ajustar se necessário</p>

              <div class="complementar__nf-grid">
                <q-input
                  v-model="informacoesComplementares"
                  outlined
                  type="textarea"
                  autogrow
                  label="Inf. complementar"
                />
                <q-input
                  v-model="informacoesFisco"
                  outlined
                  type="textarea"
                  autogrow
                  label="Inf. ao fisco"
                />
              </div>
            </div>

            <div class="complementar__bloco complementar__bloco--entrada">
              <h4 class="complementar__titulo">Observação da entrada</h4>
              <p class="complementar__hint">Registro adicional da conferência nesta unidade</p>
              <q-input
                v-model="informacaoComplementarEntrada"
                outlined
                type="textarea"
                autogrow
                label="Informação complementar da entrada"
              />
            </div>
          </div>
        </RecebimentoSecaoExpansivel>

        <div class="agro-form-actions">
          <agro-btn flat label="Cancelar" descricao="Voltar" :to="{ name: 'recebimentos-compra' }" />
          <agro-btn
            color="primary"
            unelevated
            label="Criar recebimento"
            descricao="Criar recebimento"
            type="submit"
            :loading="salvando"
          />
        </div>
      </q-form>
    </section>

    <ProdutoRapidoDialog
      v-model="dialogProdutoAberto"
      :descricao-produto-xml="itemCadastroRapido?.descricaoProdutoXml"
      :codigo-produto-xml="itemCadastroRapido?.codigoProdutoXml"
      :preco-sugerido="precoSugeridoCadastro"
      :ncm-xml="itemCadastroRapido?.ncm"
      :cest-xml="itemCadastroRapido?.cest"
      :cfop-xml="itemCadastroRapido?.cfop"
      :ean-xml="itemCadastroRapido?.ean"
      :unidade-xml="itemCadastroRapido?.unidade"
      :unidade-medida-id="itemCadastroRapido?.unidadeMedidaId"
      :origem-xml="itemCadastroRapido?.origem"
      :cst-icms-xml="itemCadastroRapido?.cstIcms"
      :csosn-xml="itemCadastroRapido?.csosn"
      :aliquota-icms-xml="itemCadastroRapido?.aliquotaIcms"
      :informacao-adicional-xml="itemCadastroRapido?.informacaoAdicional"
      :numero-lote-xml="itemCadastroRapido?.numeroLote"
      :data-validade-xml="itemCadastroRapido?.dataValidade"
      @criado="onProdutoCriado"
    />

    <FornecedorRapidoDialog
      v-model="dialogFornecedorAberto"
      :emitente="emitente"
      @criado="onFornecedorCriado"
    />
  </q-page>
</template>

<script setup lang="ts">
import FornecedorRapidoDialog from 'components/compras/FornecedorRapidoDialog.vue';
import ProdutoRapidoDialog from 'components/compras/ProdutoRapidoDialog.vue';
import RecebimentoItensSection, {
  type RecebimentoItemForm,
} from 'components/compras/RecebimentoItensSection.vue';
import RecebimentoNfePagamentosCard, {
  type ParcelaRecebimentoForm,
} from 'components/compras/RecebimentoNfePagamentosCard.vue';
import RecebimentoNfeTotaisCard from 'components/compras/RecebimentoNfeTotaisCard.vue';
import RecebimentoSecaoExpansivel from 'components/compras/RecebimentoSecaoExpansivel.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useCentrosCusto } from 'composables/useCentrosCusto';
import { usePlanoContas } from 'composables/usePlanoContas';
import { useCompras } from 'composables/useCompras';
import { useFornecedores } from 'composables/useFornecedores';
import { useNotificacao } from 'composables/useNotificacao';
import { useProdutos } from 'composables/useProdutos';
import { useRecebimentosCompra } from 'composables/useRecebimentosCompra';
import { FormaPagamento } from 'constants/enums';
import type {
  PreviewRecebimentoXmlEmitenteDto,
  PreviewRecebimentoXmlFaturaDto,
  PreviewRecebimentoXmlTotaisDto,
} from 'types/dtos/compras.dto';
import type { FornecedorDto } from 'types/dtos/fornecedor.dto';
import type { ProdutoDto } from 'types/dtos/produto.dto';
import { formatarMoedaParaInput, parseMascaraMoeda } from 'utils/formatters';
import { produtoSemNcmNoCadastro } from 'utils/recebimento-fiscal';
import { obrigatorio } from 'utils/validators';
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const {
  salvando,
  previewXmlConteudo,
  carregarXmlNfeRecebida,
  criar,
  limparPreview,
  lembrarConversao,
  sincronizarConversoes,
  lembrarFiscal,
  sincronizarDivergenciasFiscais,
} = useRecebimentosCompra();
const { receberPedido } = useCompras();
const { fornecedores, carregar: carregarFornecedores } = useFornecedores();
const { produtos, carregar: carregarProdutos } = useProdutos();
const { centroOpcoes: centroCustoOpcoes, carregar: carregarCentros } = useCentrosCusto();
const { contaOpcoes: planoContasOpcoes, carregar: carregarPlanoContas } = usePlanoContas();
const { erro } = useNotificacao();

const arquivoXml = ref<File | null>(null);
const xmlConteudo = ref('');
const fornecedorId = ref('');
const pedidoCompraId = ref('');
const chaveAcesso = ref('');
const numeroNota = ref('');
const serie = ref('');
const naturezaOperacao = ref('');
const dataEmissao = ref('');
const localizacaoEstoque = ref('');
const gerarLancamentosEfdContribuicoes = ref(false);
const emitente = ref<PreviewRecebimentoXmlEmitenteDto | null>(null);
const fatura = ref<PreviewRecebimentoXmlFaturaDto | null>(null);
const totais = ref<PreviewRecebimentoXmlTotaisDto | null>(null);
const informacoesComplementares = ref('');
const informacoesFisco = ref('');
const informacaoComplementarEntrada = ref('');
const centroCustoId = ref<string | null>(null);
const planoContas = ref('');
const parcelas = ref<ParcelaRecebimentoForm[]>([]);
const itens = ref<RecebimentoItemForm[]>([criarItemVazio()]);
const dialogProdutoAberto = ref(false);
const dialogFornecedorAberto = ref(false);
const itemCadastroRapido = ref<RecebimentoItemForm | null>(null);

const secoes = reactive({
  xml: true,
  gerais: true,
  produtos: true,
  pagamentos: true,
  totais: false,
  complementar: false,
});

const fornecedorOpcoes = computed(() =>
  fornecedores.value.map((f) => ({ label: f.razaoSocial, value: f.id })),
);
const produtoOpcoes = computed(() =>
  produtos.value.map((p) => ({
    label: p.codigo ? `${p.descricao} (${p.codigo})` : p.descricao,
    value: p.id,
  })),
);
const fornecedorNaoCadastrado = computed(
  () => !fornecedorId.value && Boolean(emitente.value?.documento || emitente.value?.razaoSocial),
);
const rotuloEmitente = computed(() => {
  const e = emitente.value;
  if (!e) return '';
  return [e.razaoSocial, e.documento].filter(Boolean).join(' — ');
});
const itensSemProduto = computed(() =>
  itens.value.filter((item) => !item.produtoId && (!!item.codigoProdutoXml || !!item.descricaoProdutoXml)),
);
const precoSugeridoCadastro = computed(() => {
  const item = itemCadastroRapido.value;
  if (!item) return 0;
  // Preço de venda é por unidade de estoque: custo já convertido pelo backend.
  return item.custoUnitarioEstoque ?? parseMascaraMoeda(item.custoUnitario) ?? 0;
});
const subtituloGerais = computed(() => {
  const partes: string[] = [];
  if (numeroNota.value) partes.push(`NF ${numeroNota.value}`);
  if (serie.value) partes.push(`série ${serie.value}`);
  return partes.join(' · ') || 'Fornecedor, chave e identificação da nota';
});
const itensComDivergenciaFiscal = computed(() =>
  itens.value.filter((item) => item.divergenciasFiscais.length > 0),
);
const itensSemNcmCadastro = computed(() => itens.value.filter(produtoSemNcmNoCadastro));
const subtituloProdutos = computed(() => {
  const partes = [`${itens.value.length} item(ns)`];
  if (itensSemProduto.value.length > 0) {
    partes.push(`${itensSemProduto.value.length} sem cadastro`);
  }
  if (itensSemNcmCadastro.value.length > 0) {
    partes.push(`${itensSemNcmCadastro.value.length} sem NCM no cadastro`);
  }
  if (itensComDivergenciaFiscal.value.length > 0) {
    partes.push(`${itensComDivergenciaFiscal.value.length} com diferença fiscal`);
  }
  return partes.join(' · ');
});
const subtituloPagamentos = computed(() => {
  if (parcelas.value.length === 0) return 'Fatura e condições de pagamento';
  return `${parcelas.value.length} parcela(s)`;
});

function criarItemVazio(): RecebimentoItemForm {
  return {
    chave: crypto.randomUUID(),
    produtoId: '',
    codigoProdutoXml: '',
    descricaoProdutoXml: '',
    ncm: '',
    cest: '',
    cfop: '',
    unidade: '',
    unidadeMedidaId: '',
    ean: '',
    origem: '',
    cstIcms: '',
    csosn: '',
    baseIcms: null,
    aliquotaIcms: null,
    valorIcms: null,
    valorIcmsDesonerado: null,
    cstIpi: '',
    valorIpi: null,
    cstPis: '',
    cstCofins: '',
    baseDifal: null,
    valorDifal: null,
    valorTotal: null,
    informacaoAdicional: '',
    quantidadeNota: '1',
    quantidadeRecebida: '1',
    custoUnitario: formatarMoedaParaInput(0),
    fatorDivisaoNfe: 1,
    quantidadeEstoque: null,
    custoUnitarioEstoque: null,
    marcaXml: '',
    divergenciasFiscais: [],
    numeroLote: '',
    dataValidade: '',
    tipoCusto: null,
    margemLucro: '',
    precoVenda: '',
  };
}

function mapearFormaPagamento(tPag: string | null | undefined): string | null {
  if (!tPag) return null;
  if (tPag === 'Boleto' || tPag === 'Pix' || tPag === 'Dinheiro') return tPag;
  switch (tPag) {
    case '01':
      return FormaPagamento.Dinheiro;
    case '15':
    case '16':
      return FormaPagamento.Boleto;
    case '17':
      return FormaPagamento.Pix;
    case '18':
      return FormaPagamento.Transferencia;
    case '03':
    case '04':
      return FormaPagamento.Cartao;
    case '02':
      return FormaPagamento.Cheque;
    default:
      return FormaPagamento.Outros;
  }
}

function normalizarDataEmissao(valor: string | null | undefined): string {
  if (!valor) return '';
  const match = /^(\d{4}-\d{2}-\d{2})/.exec(valor);
  return match?.[1] ?? valor;
}

function abrirCadastroRapido(item: RecebimentoItemForm): void {
  itemCadastroRapido.value = item;
  dialogProdutoAberto.value = true;
}

async function onProdutoCriado(produto: ProdutoDto): Promise<void> {
  const item = itemCadastroRapido.value;
  await carregarProdutos({ ativo: true });
  if (item) {
    const codigo = item.codigoProdutoXml.trim();
    const descricao = item.descricaoProdutoXml.trim();
    for (const linha of itens.value) {
      if (linha.produtoId) continue;
      const mesmoCodigo = Boolean(codigo) && linha.codigoProdutoXml.trim().toLowerCase() === codigo.toLowerCase();
      const mesmaDescricao = !codigo && Boolean(descricao) && linha.descricaoProdutoXml.trim().toLowerCase() === descricao.toLowerCase();
      if (mesmoCodigo || mesmaDescricao) linha.produtoId = produto.id;
    }
  }
  itemCadastroRapido.value = null;
}

async function onFornecedorCriado(fornecedor: FornecedorDto): Promise<void> {
  await carregarFornecedores({ ativo: true });
  fornecedorId.value = fornecedor.id;
}

async function onArquivoXmlSelecionado(file: File | FileList | null): Promise<void> {
  const selecionado = file instanceof FileList ? file.item(0) : file;
  if (!selecionado) {
    xmlConteudo.value = '';
    return;
  }
  if (!selecionado.name.toLowerCase().endsWith('.xml')) {
    erro('Selecione um arquivo XML válido.');
    arquivoXml.value = null;
    xmlConteudo.value = '';
    return;
  }
  try {
    const conteudo = (await selecionado.text()).trim();
    if (!conteudo) {
      erro('O arquivo XML está vazio.');
      arquivoXml.value = null;
      xmlConteudo.value = '';
      return;
    }
    xmlConteudo.value = conteudo;
    await analisarXml();
  } catch {
    erro('Não foi possível ler o arquivo XML.');
    arquivoXml.value = null;
    xmlConteudo.value = '';
  }
}

async function analisarXml(): Promise<void> {
  const preview = await previewXmlConteudo({ xmlConteudo: xmlConteudo.value });
  if (!preview) return;

  fornecedorId.value = preview.fornecedorId ?? '';
  emitente.value = preview.emitente;
  chaveAcesso.value = preview.chaveAcesso ?? '';
  numeroNota.value = preview.numeroNota ?? '';
  serie.value = preview.serie ?? '';
  naturezaOperacao.value = preview.naturezaOperacao ?? '';
  dataEmissao.value = normalizarDataEmissao(preview.dataEmissao);
  fatura.value = preview.fatura;
  totais.value = preview.totais;
  informacoesComplementares.value = preview.informacoesComplementares ?? '';
  informacoesFisco.value = preview.informacoesFisco ?? '';
  informacaoComplementarEntrada.value = '';

  const formaPadrao = mapearFormaPagamento(
    preview.duplicatas[0]?.formaPagamento ?? preview.pagamentos[0]?.formaPagamento,
  );

  itens.value = preview.itens.map((item) => ({
    chave: crypto.randomUUID(),
    produtoId: item.produtoId ?? '',
    codigoProdutoXml: item.codigoProdutoXml,
    descricaoProdutoXml: item.descricaoProdutoXml ?? '',
    ncm: item.ncm ?? '',
    cest: item.cest ?? '',
    cfop: item.cfop ?? '',
    unidade: item.unidade ?? '',
    unidadeMedidaId: item.unidadeMedidaId ?? '',
    ean: item.ean ?? '',
    origem: item.tributacao?.origem ?? '',
    cstIcms: item.tributacao?.cstIcms ?? '',
    csosn: item.tributacao?.csosn ?? '',
    baseIcms: item.tributacao?.baseIcms ?? null,
    aliquotaIcms: item.tributacao?.aliquotaIcms ?? null,
    valorIcms: item.tributacao?.valorIcms ?? null,
    valorIcmsDesonerado: item.tributacao?.valorIcmsDesonerado ?? null,
    cstIpi: item.tributacao?.cstIpi ?? '',
    valorIpi: item.tributacao?.valorIpi ?? null,
    cstPis: item.tributacao?.cstPis ?? '',
    cstCofins: item.tributacao?.cstCofins ?? '',
    baseDifal: item.tributacao?.baseDifal ?? null,
    valorDifal: item.tributacao?.valorDifal ?? null,
    valorTotal: item.valorTotal ?? null,
    informacaoAdicional: item.informacaoAdicional ?? '',
    quantidadeNota: String(item.quantidade),
    quantidadeRecebida: String(item.quantidade),
    custoUnitario: formatarMoedaParaInput(item.custoUnitario),
    fatorDivisaoNfe: item.fatorDivisaoNfe,
    quantidadeEstoque: item.quantidadeEstoque,
    custoUnitarioEstoque: item.custoUnitarioEstoque,
    marcaXml: item.marcaXml ?? '',
    divergenciasFiscais: item.divergenciasFiscais ?? [],
    numeroLote: item.numeroLote ?? '',
    dataValidade: item.dataValidade ?? '',
    tipoCusto: null,
    margemLucro: '',
    precoVenda: '',
  }));

  if (itens.value.length === 0) itens.value = [criarItemVazio()];

  for (const item of itens.value) {
    lembrarFiscal(item);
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

  parcelas.value = preview.duplicatas.map((d) => ({
    chave: crypto.randomUUID(),
    numero: d.numero ?? '',
    vencimento: d.vencimento,
    valor: formatarMoedaParaInput(d.valor),
    formaPagamento: mapearFormaPagamento(d.formaPagamento) ?? formaPadrao,
    centroCustoId: d.centroCustoId ?? null,
    planoContas: d.planoContas ?? '',
  }));

  secoes.gerais = true;
  secoes.produtos = true;
  secoes.pagamentos = true;
  secoes.totais = false;
}

async function salvar(): Promise<void> {
  if (fornecedorNaoCadastrado.value) {
    erro('Cadastre o fornecedor do XML antes de criar o recebimento.');
    return;
  }

  if (itens.value.length === 0 || itens.value.some((item) => !item.produtoId)) {
    erro('Vincule todos os produtos antes de criar o recebimento.');
    return;
  }

  if (itensSemNcmCadastro.value.length > 0) {
    erro('Cadastre o NCM dos produtos antes de criar o recebimento.');
    return;
  }

  const criado = await criar({
    fornecedorId: fornecedorId.value,
    pedidoCompraId: pedidoCompraId.value || null,
    xmlConteudo: xmlConteudo.value.trim() || null,
    chaveAcesso: chaveAcesso.value.trim() || null,
    numeroNota: numeroNota.value.trim() || null,
    serie: serie.value.trim() || null,
    localizacaoEstoque: localizacaoEstoque.value.trim() || null,
    gerarLancamentosEfdContribuicoes: gerarLancamentosEfdContribuicoes.value,
    itens: itens.value.map((i) => ({
      produtoId: i.produtoId,
      codigoProdutoXml: i.codigoProdutoXml || null,
      quantidadeNota: Number(i.quantidadeNota),
      quantidadeRecebida: Number(i.quantidadeRecebida),
      custoUnitario: parseMascaraMoeda(i.custoUnitario) ?? 0,
      numeroLote: i.numeroLote.trim() || null,
      dataValidade: i.dataValidade || null,
    })),
  });

  if (criado) {
    limparPreview();
    await router.push({ name: 'recebimento-compra-detalhe', params: { id: criado.id } });
  }
}

let conversaoTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () =>
    itens.value
      .map((item) => `${item.chave}|${item.produtoId}|${item.quantidadeRecebida}|${item.custoUnitario}`)
      .join(';'),
  () => {
    clearTimeout(conversaoTimer);
    conversaoTimer = setTimeout(() => {
      void sincronizarConversoes(itens.value);
    }, 400);
  },
);

let fiscalTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () =>
    itens.value
      .map(
        (item) =>
          `${item.chave}|${item.produtoId}|${item.ncm}|${item.cest}|${item.origem}|${item.cstIcms}|${item.csosn}|${item.aliquotaIcms}`,
      )
      .join(';'),
  () => {
    clearTimeout(fiscalTimer);
    fiscalTimer = setTimeout(() => {
      void sincronizarDivergenciasFiscais(itens.value);
    }, 400);
  },
);

onMounted(async () => {
  void carregarFornecedores({ ativo: true });
  void carregarProdutos({ ativo: true });
  void carregarCentros();
  void carregarPlanoContas();
  const nfeRecebidaId = route.query.nfeRecebidaId;
  if (typeof nfeRecebidaId === 'string' && nfeRecebidaId) {
    const xml = await carregarXmlNfeRecebida(nfeRecebidaId);
    if (xml) {
      xmlConteudo.value = xml.trim();
      await analisarXml();
    }
  }
  const pedidoId = route.query.pedidoCompraId;
  if (typeof pedidoId === 'string' && pedidoId) {
    pedidoCompraId.value = pedidoId;
    const recebimento = await receberPedido(pedidoId);
    if (recebimento) {
      await router.replace({
        name: 'recebimento-compra-detalhe',
        params: { id: recebimento.id },
      });
    }
  }
});
</script>

<style scoped>
.form-grid {
  display: grid;
  gap: var(--spacing-4);
}
.banner-faltantes {
  margin: var(--spacing-4) 0 0;
  padding: var(--spacing-4);
  border: var(--border-width-thin) solid var(--color-warning-500);
  border-left: var(--border-width-accent) solid var(--color-warning-500);
  border-radius: var(--radius-md);
  background: var(--color-warning-50);
}
.banner-faltantes__titulo {
  margin: 0 0 var(--spacing-2);
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  color: var(--color-warning-700);
}
.banner-faltantes__texto {
  margin: 0 0 var(--spacing-3);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.complementar {
  display: grid;
  gap: var(--spacing-5);
}

.complementar__bloco {
  display: grid;
  gap: var(--spacing-3);
}

.complementar__bloco--entrada {
  padding-top: var(--spacing-4);
  border-top: var(--border-width-thin) solid var(--color-border-default);
}

.complementar__titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.complementar__hint {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.complementar__nf-grid {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr));
}
</style>
