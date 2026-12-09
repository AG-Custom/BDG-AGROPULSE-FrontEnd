import { estoqueService } from 'services/estoque.service';
import { ref } from 'vue';

export function useNumerosLotes() {
  const numeros = ref<Record<string, string>>({});

  async function resolver(ids: Array<string | null | undefined>): Promise<void> {
    const pendentes = [
      ...new Set(ids.filter((id): id is string => !!id && !(id in numeros.value))),
    ];
    if (pendentes.length === 0) return;

    const resultados = await Promise.allSettled(pendentes.map((id) => estoqueService.obterLote(id)));
    const proximo = { ...numeros.value };
    resultados.forEach((resultado, indice) => {
      const id = pendentes[indice]!;
      proximo[id] = resultado.status === 'fulfilled' ? resultado.value.numeroLote : '—';
    });
    numeros.value = proximo;
  }

  function numeroLote(id: string | null | undefined): string {
    if (!id) return '—';
    return numeros.value[id] ?? '…';
  }

  return { numeros, resolver, numeroLote };
}
