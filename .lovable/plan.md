# Análise UX/UI da Embriosul e plano de melhorias

Revisei a home, a página Sobre, as 6 landing pages de curso, o CSS e o JS. A base visual está forte (hero editorial, tons alternados, galeria, animações). O que falta é sobretudo **conversão, confiança e conteúdo de decisão** — hoje o site informa bem, mas não fecha o ciclo com o visitante.

## Diagnóstico — pontos fracos principais

1. **Conversão frágil.** O único caminho de contato é um formulário marcado como "demonstrativo — nenhum dado é enviado". Um lead que se interessa não tem para onde ir. Não há WhatsApp, não há indicação de resposta, nem CTA fixo na home.
2. **Falta de informação de decisão nos cursos.** As landing pages não trazem preço/faixa de investimento, datas das turmas, carga horária clara em destaque, formas de pagamento, o que está incluído nem política de vagas. Isso é o que o visitante busca antes de falar com a escola.
3. **Prova social ainda genérica.** Depoimentos existem como cards de vídeo, mas sem nome, cargo, cidade e curso feito. Sem isso, prova social não gera confiança em nicho técnico.
4. **Ausência de página de contato e institucional completa.** Não há endereço do local das práticas, mapa, CNPJ/razão social, política de privacidade — itens que sinalizam empresa real e são exigidos para anunciar (Meta/Google Ads).
5. **Navegação não guia o visitante.** O menu mistura âncoras e páginas; não há índice de cursos como página própria (`/cursos`), nem breadcrumbs nas landing pages, nem links cruzados entre cursos relacionados.
6. **Formulário sem qualificação.** Não pergunta curso de interesse, formação atual nem cidade — informação essencial para a equipe priorizar contatos.
7. **Sinais de credenciamento pouco visíveis.** CRBM, ABRAFE, Clínica Embryo, certificado de participação aparecem em texto corrido, não como faixa de credibilidade.
8. **Detalhes de acabamento.** Falta estado de foco/hover consistente em alguns cards, o vídeo da hero não tem controle de play/pause visível, e as galerias não indicam que são clicáveis em mobile.

## O que implementar

### 1. Camada de conversão (maior impacto)
- Botão flutuante de WhatsApp em todas as páginas, com mensagem pré-preenchida por curso.
- Formulário funcional com campos de qualificação (nome, e-mail, WhatsApp, formação, cidade, curso de interesse, mensagem) e mensagem de sucesso real.
- Bloco "o que acontece depois que você envia" (prazo de resposta, próximo passo).
- CTA fixo discreto na home em mobile.

### 2. Landing pages de curso
- Ficha de investimento e turma no topo: carga horária, formato, cidade, próxima data, faixa de investimento ou "sob consulta", formas de pagamento.
- Bloco "para quem é / não é este curso".
- Bloco "o que você leva" (certificado, material, acesso, número de alunos por bancada).
- Breadcrumbs + seção "cursos relacionados" ao final.
- FAQ ampliado com objeções reais (habilitação, pré-requisito, hospedagem, reagendamento).

### 3. Páginas novas
- `/cursos.html` — índice completo com filtros por formato (online, presencial, combinado).
- `/contato.html` — formulário, WhatsApp, e-mail, endereço das práticas, mapa e horários.
- `/politica-de-privacidade.html` — requisito para tráfego pago e LGPD.

### 4. Confiança
- Faixa de credibilidade abaixo da hero (CRBM-6, ABRAFE, UFRJ, Clínica Embryo, SBRH).
- Depoimentos com nome, cargo, cidade e curso; formato citação + foto ao lado do vídeo.
- Seção "onde nossos alunos atuam" (se houver dados) ou "resultados da turma".

### 5. Acabamento UX e acessibilidade
- Controle de pausar vídeo na hero e respeito a `prefers-reduced-motion` (já parcial).
- Indicador de "clique para ampliar" nas galerias em toque.
- Estados de foco visíveis e consistentes em todos os cards clicáveis.
- Revisão de contraste do texto secundário sobre fundo escuro.

### 6. SEO e performance
- `og:image` real por página (hero/foto do curso) em vez de ausência de preview.
- JSON-LD `Course` completo com `provider`, `hasCourseInstance` (modalidade e local) e `BreadcrumbList`.
- Sitemap atualizado com as páginas novas.
- Pré-carregamento apenas do essencial; vídeos secundários só sob clique (já em parte).

## Notas técnicas
Tudo continua em HTML/CSS/JS vanilla dentro de `public/`, seguindo os tokens já definidos em `public/css/style.css` e os padrões de seção existentes (`.section`, `tone-light`/`tone-tint`, `.reveal`). O envio real do formulário requer backend — posso ativar o Lovable Cloud para gravar e notificar os leads, ou deixar o formulário apontando para WhatsApp/e-mail se você preferir sem backend.

## Ordem sugerida
1. Conversão (WhatsApp, formulário qualificado, faixa de credibilidade)
2. Landing pages de curso (investimento, para quem é, o que leva, relacionados)
3. Páginas novas (/cursos, /contato, /privacidade)
4. Depoimentos nominais + acabamento UX
5. SEO estruturado e sitemap
