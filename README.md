# Embriosul Digital

Você é um Senior Web Designer, UI/UX Designer, Front-end Developer e Creative Developer, especializado em websites institucionais premium para empresas de saúde, ciência e educação.

Crie um website institucional moderno, elegante e sofisticado para a **Embriosul**, escola de educação profissional em **Embriologia e Reprodução Humana Assistida (RHA)**. O resultado deve parecer produto de agência premium — não um template genérico de curso online.

**Referência de estilo obrigatória:** https://www.qualitas-payroll.co.uk/
Estude essa referência antes de desenhar. Características a replicar:
- Hero **split-screen**: metade com texto sobre fundo escuro sólido (com uma forma orgânica/blob sutil de fundo), metade com **foto real de pessoa em tela cheia** (object-fit: cover), navbar **transparente sobreposta** ao hero que ganha fundo sólido/blur só ao rolar a página.
- **Badges/pills flutuantes** sobre a foto (ex: "Quality / Reliability / Transparency" no site de referência), com um pontinho colorido + texto, fundo translúcido com blur.
- Tipografia fina: títulos grandes em peso **300 (light)**, com **letter-spacing negativo agressivo** (-0.02 a -0.03em) — não serifa pesada, não peso bold genérico.
- Botões **pill** (border-radius total), alto contraste (branco sobre fundo escuro / escuro sobre fundo claro), **sem sombras coloridas nem glow**.
- Números/estatísticas grandes e finos (ex: "15,000+"), não em caixinhas com ícone.
- **Muito pouco uso de card com borda + sombra + ícone circular** — isso lê como template amador. Prefira grids editoriais com linhas divisórias finas (hairline) e numeração (01, 02, 03...) no lugar de ícones repetidos.
- Sombras discretas em toda a UI (nunca `box-shadow` chamativo).
- Espaço em branco generoso, composição assimétrica, aparência de revista/relatório corporativo científico.

**Não fazer:** flat design genérico, ícones circulares idênticos em todo card, gradientes turquesa espalhados por toda a página, sombras pesadas, cantos muito arredondados em tudo, textos grandes centralizados sem hierarquia.

---

## 2. IDENTIDADE VISUAL (usar exatamente estes códigos)

### Paleta de cores
```css
:root {
  --color-primary: #05BEC6;        /* ciano/turquesa — cor de marca, usar com moderação (acentos, pontos, links) */
  --color-primary-dark: #049198;   /* variação escura do primary, para hover/contraste em fundo claro */
  --color-secondary: #083C57;      /* azul-petróleo escuro — fundos escuros, textos institucionais, navbar */
  --color-background: #F4FCFE;     /* quase-branco azulado — fundo claro padrão */
  --color-surface: #FFFFFF;        /* fundo de cards/seções brancas */
  --color-text: #0D2733;           /* texto principal */
  --color-text-muted: #4C6672;     /* texto secundário/parágrafos */
}
```
Regra: o turquesa `#05BEC6` é acento, não protagonista. A cor dominante das seções deve alternar entre branco/off-white e o azul-petróleo escuro `#083C57` (hero, CTA final, footer, seções de autoridade). Evite "sopa de gradiente" turquesa.

### Tipografia
- Fonte web oficial: **Montserrat** (Google Fonts, pesos 100–900, itálico disponível).
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
```
- Uso: títulos grandes (hero, números de destaque) em Montserrat peso **300**, com letter-spacing negativo. Textos de apoio/corpo em Montserrat 400–500. Pode-se combinar com uma serifada elegante (ex: Fraunces) **apenas** em pequenos detalhes editoriais (aspas de depoimento, palavra de destaque em itálico dentro de um título) — nunca como fonte dominante.
- ⚠️ Existe uma peça gráfica (capa de PDF) que usa a fonte "Avenir" — mas para o site, a referência oficial e válida é **Montserrat**.

### Logo
- Arquivo vetorial em `Materiais/logo.svg` (sem texto editável, sem variação monocromática disponível). Se a IA que for gerar o site não tiver acesso ao arquivo, criar um logotipo textual simples "Embriosul" em Montserrat + um símbolo abstrato circular (célula estilizada) usando a paleta acima.

### Tom de voz
Didático e acessível, porém tecnicamente correto. Evitar gírias excessivas. Frases de autoridade curtas e diretas. Não usar emojis no site (apenas nas redes sociais, fora de escopo aqui).

---

## 3. FOTOGRAFIA REAL DISPONÍVEL

Existe uma foto profissional real da diretora **Rayssa Alves de Lima** (arquivo `Materiais/raissa.png`, fundo escuro/preto, enquadramento de corpo inteiro, blazer branco). Ela deve ser usada:
1. Como **imagem do hero** (painel direito, tela cheia, `object-fit: cover`, `object-position: top center`), com um leve gradiente escurecendo as bordas para integrar ao fundo azul-petróleo do site.
2. Em um **bloco de destaque "Diretora"** logo após o hero — foto + biografia completa (ver seção 5), pois ela é referência nacional na área e deve receber peso visual proporcional.
3. Como **avatar no card dela** na seção de corpo docente (recorte quadrado/circular, plano mais fechado, rosto e ombros).

Para as demais professoras (Dani, Ivana) **não há foto disponível** — usar silhueta/avatar ilustrativo neutro, nunca fotos de banco de imagens genéricas nem inventar rostos.

Evitar clichês de imagem: médicos sorrindo para câmera, jaleco genérico, banco de imagem hospitalar, famílias genéricas. Prefira composições abstratas científicas (círculos concêntricos, glow sutil simulando microscopia/célula) como elemento decorativo complementar, nunca como substituto de fotografia real quando ela existir.

---

## 4. QUEM É A EMBRIOSUL (não inventar além disto)

**O que é:** Escola de educação profissional em Reprodução Humana Assistida (RHA) e Embriologia, focada na formação prática de profissionais de laboratório de FIV. Aparece também sob a marca de campanha "Cursau EmbrioSul" em materiais comerciais (usar apenas "Embriosul" como nome institucional do site).

**Proposta de valor:** Preencher a lacuna entre a teoria (graduação/pós-graduação em RHA) e a prática exigida pelo mercado. O mercado de RHA exige prática comprovada para contratar, e poucas clínicas treinam o profissional júnior internamente.

> Frase de posicionamento oficial (pode ser usada como headline/manifesto):
> **"Transforme a insegurança técnica em autoridade clínica para atuar em centros de Reprodução Humana e Laboratórios de Análises Clínicas de alta performance."**

**Modelo de entrega:** Teoria online ao vivo + práticas presenciais (hands-on) com certificado. Praça presencial: **Curitiba/PR**. Cursos vendidos separadamente ou em combos (teórico / prático / completo). Vagas limitadas, pagamento antecipado.

**Projetos anunciados (mencionar como "em breve", sem detalhar):**
- Laboratório Escola – Reprodução Humana (estrutura própria de ensino prático, sem detalhes públicos)
- Aulão gratuito de Reprodução Humana (evento de topo de funil)
- "Horas de voo": compra opcional de horas adicionais no micromanipulador para alunos certificados

**Presença institucional:** A diretora Rayssa Alves participou como moderadora do 5º Curso Teórico de Embriologia Online da SBRH (Sociedade Brasileira de Reprodução Humana).

---

## 5. EQUIPE E CORPO DOCENTE

### Rayssa Alves de Lima — Diretora (dar destaque máximo no site)
- Diretora da Embriosul.
- Biomédica formada há 11 anos, habilitada em Reprodução Humana.
- Mestre em Reprodução pela **UFRJ**.
- Pós-graduada em Gestão da Qualidade voltada a laboratórios de FIV.
- Diretora do laboratório de FIV da **Clínica Embryo** (Curitiba).
- Professora do ensino superior privado.
- Membro da comissão de reprodução humana do **CRBM-6**.
- **Vice-presidente da ABRAFE** (Associação Brasileira de Apoio à Fertilidade).
- Moderadora no 5º Curso Teórico de Embriologia Online da **SBRH**.
- Responsável pelo curso "FIV na Prática" e pela docência de "Espermograma".
- **Possui foto profissional real disponível** (ver seção 3).

### Professora Dani — Processamento seminal
- Graduada em Biomedicina pela **Universidade Positivo**, habilitação em análises clínicas e reprodução humana.
- Mestrado em Farmacologia pela **UFPR**, linha de pesquisa em Toxicologia Reprodutiva.
- Pós-graduação em Reprodução Humana pela **PUC Minas**.
- Embriologista Sênior na **Clínica Embryo**. Também ministra aulas e palestras em universidades.
- Sem foto disponível — usar avatar ilustrativo.

### Professora Ivana — Análise seminal / andrologia
- Formada em Ciências Biológicas pela **UFPR**.
- Embriologista responsável desde 2001 pelo laboratório de FIV da **Clínica Fertway Reprodução Humana** (Curitiba/PR).
- Certificado de Embriologista Clínica pelo Programa de Educação Continuada da **RedLara**.
- Conselho fiscal da **Pronúcleo** – Associação de Embriologistas do Brasil.
- Doutoranda em Ciências da Saúde pela **PUC-PR**.
- Sem foto disponível — usar avatar ilustrativo.

---

## 6. CURSOS (dados reais — usar exatamente estes)

### 6.1 FIV na Prática — Introdução ao laboratório de reprodução humana
- **Professora:** Rayssa Alves de Lima
- **Formato:** Presencial, 2 dias · **Local:** Curitiba/PR
- **Dia 1 (expositivo):** fisiologia reprodutiva e estímulo ovariano; indicações para FIV; etapas laboratoriais pré-ICSI, ICSI e punção ovariana; cultivo, avaliação e transferência embrionária; noções de vitrificação e biópsia embrionária.
- **Dia 2 (prático):** prática de prioridades na rotina; preparo de placas de cultivo; controle de qualidade (CQ); montagem de cateter de transferência embrionária; treino de manipulação com beads; demonstração de materiais de rotina.
- **Observação:** é o curso "porta de entrada" para quem quer conhecer o laboratório de FIV como um todo. **Este é o curso indicado para a seção "Curso em Destaque".**

### 6.2 Espermograma Completo + Processamento Seminal ("Formação Completa em Andrologia")
- **Professoras:** Rayssa, Dani e Ivana
- **Formato:** Teoria online ao vivo + prática presencial em Curitiba. Certificado incluso.
- **Estrutura (dois cursos, uma formação):**
  - *Curso 1 — Espermograma:* análise macroscópica, análise microscópica, teste de vitalidade, morfologia, interpretação de resultados — critérios OMS/WHO 6ª edição (2021).
  - *Curso 2 — Processamento Seminal:* capacitação espermática, gradiente de densidade, Swim-Up, Sperm Wash, microfluídica.
- **Opções de compra:** Teórico completo (só aulas ao vivo + certificado) ou Teórico + Prático completo (inclui práticas presenciais).
- Posicionamento: *"Transforme a insegurança técnica em autoridade clínica para atuar em centros de Reprodução Humana e Laboratórios de Análises Clínicas de alta performance."*

### 6.3 Manejo Clínico em Reprodução Assistida
- **Modalidade:** Online · **Carga horária:** 6h
- **Corpo docente:** médicos especialistas em reprodução humana + participação de biomédica embriologista relacionando condutas médicas a impactos laboratoriais.
- **Programa:** (1) ciclo menstrual regular — fisiologia hormonal; (2) manejo do ciclo para coito programado e IIU; (3) manejo do ciclo para FIV — protocolos de estímulo e bloqueios hormonais; (4) preparo endometrial para transferência embrionária; (5) fórum de discussão clínica; (6) conexão clínica ↔ laboratório.
- **Proposta:** desenvolvido para embriologistas que desejam compreender o raciocínio médico por trás da manipulação hormonal do ciclo.

### 6.4 Cursos anunciados sem ementa pública (marcar claramente como "conteúdo demonstrativo" / "em breve", nunca apresentar como se tivessem ementa real)
- Capacitação espermática
- Vitrificação de oócitos e embriões
- Curso de ICSI (do zero ou aperfeiçoamento)
- Biópsia de blastocisto
- Controle clínico da RHA para embriologistas (pode se sobrepor ao Manejo Clínico)
- Como ingressar e se manter na área (carreira)
- Treinamentos personalizados sob demanda

### 6.5 Extras mencionados
- "Horas de voo": compra opcional de horas no micromanipulador após certificado.
- Laboratório Escola – Reprodução Humana: projeto anunciado, sem detalhes.

**Preços:** NÃO exibir valores no site a menos que explicitamente fornecidos no momento da geração (os preços documentados na base comercial não devem ser publicados sem validação atual). Usar CTA "Consulte valores e turmas" quando necessário.

---

## 7. POLÍTICA DE CANCELAMENTO (resumo para página/FAQ, se houver)

Baseada no CDC (Lei 8.078/90):
1. Vaga confirmada só após pagamento integral antecipado. Vagas limitadas e intransferíveis.
2. Direito de arrependimento: 7 dias corridos após confirmação do pagamento, reembolso integral (art. 49 CDC). ⚠️ Exceção: no curso de Espermograma, não se aplica se a compra for feita na semana do curso.
3. Cancelamento após 7 dias: até 15 dias antes = 70% de reembolso; entre 14–7 dias = 50%; menos de 7 dias = 0%.
4. Não comparecimento sem aviso = sem reembolso.
5. Cancelamento pela organização: aluno escolhe entre reembolso integral ou crédito para próxima turma.
6. Inscrição + pagamento implica aceite da política.

---

## 8. PÚBLICO-ALVO

Segmentos: recém-formado sem experiência; recém-formado em pós-graduação de RHA; graduando estagiando na área; graduando sem estagiar; profissional já atuante.

Personas de maior conversão:
- **Pós-graduando em RHA** — tem teoria, não tem prática; quer hands-on + certificado.
- **Embriologista júnior** — quer aumento salarial e desenvolvimento profissional; não tem quem o treine na clínica; busca dominar técnicas que diferenciam júnior de pleno/sênior.

---

## 9. REGRAS DE COMPLIANCE COMERCIAL (obrigatório respeitar)

**Nunca prometer no site:**
- ❌ "Você vai sair contratado."
- ❌ "Vai ganhar R$ XX" (nenhuma promessa de faixa salarial específica ao aluno).
- ❌ "Garantimos emprego."
- ❌ "Habilitação em Reprodução Humana" — os cursos são capacitação/certificado, **não conferem habilitação profissional**.

Benefícios que podem ser comunicados: experiência prática, currículo mais competitivo, entrada na área, desenvolvimento profissional, aumento de competitividade (nunca "aumento salarial garantido").

---

## 10. DADOS INSTITUCIONAIS AUSENTES (usar placeholder, nunca inventar)

- Razão social, CNPJ → `[A DEFINIR]`
- Endereço completo em Curitiba → `[Endereço da unidade — Curitiba/PR]`
- Telefone/WhatsApp → `[(00) 00000-0000]`
- E-mail oficial → `[email@embriosul.com.br]`
- Redes sociais oficiais (Instagram/LinkedIn) → link placeholder `#`
- Ano de fundação, número de alunos formados, número de turmas realizadas → `[NÚMERO DE ALUNOS]`, `[ANOS DE EXPERIÊNCIA]`, `[NÚMERO DE CURSOS]`
- Depoimentos de alunos reais → não existem; usar depoimentos de exemplo **marcados explicitamente como "conteúdo demonstrativo"**
- Fotos de Dani e Ivana → não existem; usar avatar ilustrativo, nunca banco de imagens genérico

---

## 11. ESTRUTURA DO SITE

```
NAVBAR (transparente sobre o hero, sólida ao rolar)
↓
HERO (split-screen: texto + foto real da Rayssa, badges flutuantes)
↓
DIRETORA — SPOTLIGHT (foto + bio completa da Rayssa)
↓
SOBRE A EMBRIOSUL (texto + indicadores numéricos grandes)
↓
DIFERENCIAIS (grid editorial numerado, sem ícones circulares repetidos)
↓
CURSOS (grid de cards com filtro por modalidade: presencial/online/híbrido)
↓
CURSO EM DESTAQUE (FIV na Prática)
↓
AUTORIDADE / CREDENCIAIS (ABRAFE, CRBM-6, SBRH, critérios OMS)
↓
CORPO DOCENTE (Rayssa com foto real + Dani/Ivana com avatar)
↓
DEPOIMENTOS (marcados como demonstrativos, slider)
↓
CTA FINAL
↓
CONTATO (formulário + dados de contato)
↓
FOOTER
```

CTA principal do site: **"Conheça nossos cursos"**. CTA secundário: **"Saiba mais sobre a Embriosul"**.

---

## 12. TECNOLOGIA (regra obrigatória)

Apenas **HTML5 + CSS3 + JavaScript Vanilla**. Proibido: React, Next.js, Vue, Angular, Svelte, Tailwind, Bootstrap, jQuery, bibliotecas de animação ou UI de terceiros. O site deve funcionar abrindo `index.html` diretamente, sem build step.

Estrutura de pastas:
```
/
├── index.html
├── css/style.css
├── js/script.js
└── assets/
    ├── images/   (fotos reais: rayssa-hero.jpg, rayssa-headshot.jpg, logo.svg)
    └── icons/
```

JavaScript organizado em funções nomeadas e chamadas no DOMContentLoaded, por exemplo:
```javascript
initNavigation();
initScrollReveal();
initCourseFilters();
initTestimonials();
initContactForm();
initBackToTop();
```

Requisitos técnicos: HTML semântico, `prefers-reduced-motion` respeitado, acessibilidade básica (labels, alt text, foco visível, contraste adequado), responsivo (desktop grande / desktop / tablet / mobile), performance leve (sem bibliotecas pesadas, CSS transforms/opacity para animação, `IntersectionObserver` para scroll reveal), SEO básico (title, meta description, Open Graph, headings hierárquicos).

Formulário de contato: campos Nome, E-mail, Telefone, Curso de interesse, Mensagem. Sem backend real — validar no front-end e deixar claro visualmente que é demonstrativo/aguardando integração, nunca simular envio bem-sucedido para um backend inexistente.

---

## 13. RESUMO DAS DECISÕES DE DESIGN JÁ VALIDADAS (histórico do projeto)

Este site já passou por uma primeira versão (flat/genérica, rejeitada) e uma segunda rodada de refinamento tomando o Qualitas Payroll como referência. Decisões já validadas que devem ser mantidas:

1. Hero split-screen com foto real, não ilustração abstrata como protagonista.
2. Tipografia fina (peso 300) com tracking negativo para títulos grandes — substitui a serifada pesada usada na primeira versão.
3. Botões pill de alto contraste sem glow colorido.
4. Cards de diferenciais/autoridade viraram grids editoriais com divisórias finas e numeração, no lugar de caixas com ícone circular + sombra.
5. Números/indicadores institucionais grandes e finos, estilo "estatística de revista", não em card colorido.
6. Sombras discretas em toda a interface.
7. Rayssa (diretora) recebe destaque visual proporcional à sua relevância: foto no hero, seção spotlight dedicada, e foto real no card de professora — nunca tratada como "mais uma" no grid genérico.

---

*Fim do prompt mestre. Ao gerar o site, priorize fidelidade aos dados das seções 4–10 (não inventar nada além do que está aqui) e ao direcionamento de design das seções 1–2 e 13.*

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/80806264-a8f0-4212-afc5-66aaf00f5717).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
