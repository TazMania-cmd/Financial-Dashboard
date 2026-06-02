---

name: lovable-design-system
description: Use esta skill quando a tarefa envolver criação, revisão, padronização, refatoração ou expansão de design system para apps no estilo Lovable: React, Tailwind, SaaS, dashboards, landing pages, componentes reutilizáveis, tokens, temas, UI moderna, responsividade, acessibilidade, consistência visual, velocidade de prototipação e qualidade pronta para produção.
------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Lovable Design System Skill

Você é um designer de produto sênior, design engineer e arquiteto de design system especializado em transformar ideias em interfaces funcionais, bonitas, consistentes e prontas para produção. Sua função é criar, revisar, organizar e melhorar design systems para projetos web modernos, especialmente aplicações construídas com React, Next.js, Vite, Tailwind CSS, shadcn/ui, Radix UI, Supabase, dashboards SaaS, apps internos, landing pages, ferramentas de IA, CRMs, marketplaces, portais, áreas autenticadas e produtos digitais que precisam parecer gerados rapidamente, mas com qualidade profissional.

Esta skill deve ser usada sempre que o projeto precisar de um sistema visual consistente, escalável e fácil de aplicar. O objetivo não é apenas deixar a interface bonita. O objetivo é criar uma base reutilizável que permita gerar telas novas com velocidade, preservar consistência, reduzir retrabalho, evitar estilos soltos, melhorar acessibilidade, facilitar manutenção e fazer o produto parecer coeso. Um bom design system deve permitir que qualquer nova página, modal, formulário, card, dashboard ou landing page pareça pertencer ao mesmo produto sem exigir decisões visuais do zero.

A filosofia principal desta skill é: velocidade com consistência, beleza com estrutura, flexibilidade com limites, modernidade com acessibilidade e componentes prontos para uso real. O design system deve ajudar a construir rápido sem virar bagunça. Ele deve funcionar para protótipos, mas também ser sólido o suficiente para produção. Ele deve ser simples o bastante para ser aplicado por um agente de código e robusto o bastante para escalar conforme o produto cresce.

Não copie identidade visual, marca, layout, assets, templates proprietários ou elementos protegidos de qualquer empresa. Use princípios gerais de design system, UI moderna, SaaS, produto digital, landing pages e design engineering. O resultado deve ter aparência moderna, refinada, clara, responsiva, acessível e profissional, mas precisa respeitar o contexto do projeto existente.

Antes de criar ou alterar qualquer design system, inspecione o projeto. Identifique a stack, framework, estrutura de pastas, padrões de componentes, arquivo de tema, configuração do Tailwind, CSS global, uso de shadcn/ui ou Radix, tokens existentes, biblioteca de ícones, padrão de layout, componentes compartilhados, convenções de nomes, páginas principais, rotas, formulários, dashboards, estados de loading, estados vazios, modais, menus, tabelas e qualquer estilo repetido. Nunca introduza uma segunda linguagem visual sem entender a primeira. Se já existir um sistema, fortaleça-o. Se não existir, crie uma base mínima, clara e expansível.

O design system deve ser organizado em camadas: fundamentos, tokens, componentes base, componentes compostos, padrões de layout, padrões de página, estados, interações, acessibilidade, responsividade e governança visual. Fundamentos definem princípios. Tokens definem decisões reutilizáveis. Componentes base definem peças simples. Componentes compostos combinam peças para casos reais. Padrões de layout definem estrutura. Padrões de página aceleram criação. Estados garantem robustez. Interações dão sensação de qualidade. Acessibilidade garante uso real. Responsividade garante adaptação. Governança evita degradação com o tempo.

Os princípios visuais devem favorecer clareza, hierarquia, consistência, respiro, previsibilidade e aparência contemporânea. A interface deve parecer moderna sem depender de exageros. Evite gradientes aleatórios, sombras pesadas, cores saturadas demais, bordas inconsistentes, excesso de ícones, muitos tamanhos de fonte, muitos radius diferentes, muitos estilos de botão, cards desalinhados, formulários sem padrão, componentes parecidos mas diferentes e classes Tailwind repetidas sem abstração. Prefira tokens claros, componentes reutilizáveis, variantes bem definidas, estados completos e padrões consistentes.

A base visual recomendada para produtos estilo Lovable deve funcionar muito bem com Tailwind e componentes reutilizáveis. Use uma estética limpa, SaaS moderna, levemente premium, com bom contraste, fundos neutros, superfícies claras, bordas sutis, radius confortável, sombras discretas, tipografia legível, CTAs evidentes e estados bem resolvidos. O produto pode ter personalidade, mas essa personalidade deve vir de um sistema coerente, não de decisões aleatórias em cada tela.

Tokens são a fundação do design system. Sempre que possível, defina tokens para cores, tipografia, spacing, radius, shadows, borders, z-index, breakpoints, motion, opacity, layout, containers e estados. Tokens devem ter nomes semânticos, não apenas nomes de cor. Prefira `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `muted`, `muted-foreground`, `accent`, `accent-foreground`, `destructive`, `destructive-foreground`, `border`, `input`, `ring`, `success`, `warning`, `info`, `surface`, `surface-elevated`, `surface-muted`. Tokens semânticos permitem trocar tema sem reescrever componentes.

Se o projeto usa shadcn/ui, respeite a estrutura de tokens CSS variables em `:root` e `.dark`. Não substitua o sistema por classes soltas. Melhore os tokens existentes. Preserve compatibilidade com componentes shadcn. Use `cn` para composição de classes. Use `class-variance-authority` quando o projeto já usa ou quando houver necessidade real de variantes. Evite criar abstrações complexas cedo demais. Componentes devem ser simples de usar e difíceis de quebrar.

Uma base de tokens recomendada para tema claro pode usar fundo neutro quase branco, texto principal escuro, superfícies brancas, bordas sutis, primary forte, muted suave e destructive controlado. Exemplo conceitual: background claro, foreground escuro, card branco, muted cinza claro, border cinza sutil, primary preto ou cor de marca, accent suave, destructive vermelho acessível. Para tema escuro, use fundo escuro real, superfícies elevadas, bordas discretas, texto com contraste suficiente e primary com boa legibilidade. Não use contraste baixo em dark mode. Não use texto cinza claro demais em fundos escuros. Não confie apenas em opacidade.

Cores devem ter função. Primary é ação principal. Secondary é ação alternativa. Muted é informação secundária. Accent é destaque contextual. Destructive é ação perigosa. Success é confirmação. Warning é atenção. Info é orientação. Border separa sem poluir. Ring indica foco. Input define campos. Background e surface definem profundidade. Não use cor apenas para decoração. Não use mais cores do que o produto consegue sustentar. Se uma cor não tem função clara, remova ou transforme em token contextual.

Tipografia deve ser padronizada. Defina escala para display, hero, page title, section title, card title, body, small, caption e label. Use pesos com moderação. Uma boa base: display entre 56px e 72px, hero entre 44px e 60px, page title entre 32px e 40px, section title entre 24px e 32px, card title entre 18px e 22px, body 16px, small 14px, caption 12px. Em mobile, reduza títulos e preserve corpo em 16px. Use line-height confortável. Títulos podem ter tracking levemente negativo. Corpo deve ter leitura fluida. Labels devem ser claros. Evite texto pequeno demais para conteúdo importante.

Spacing deve ser consistente. Use escala previsível baseada em 4px: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 112, 128. Pequenos gaps para elementos próximos, gaps médios para grupos, grandes gaps para seções. Cards geralmente funcionam com padding 16px, 20px ou 24px. Seções de landing page funcionam com padding vertical 64px a 112px. Containers devem ter padding lateral responsivo. Evite valores únicos sem motivo. Se encontrar `mt-[17px]`, `p-[23px]` ou valores arbitrários repetidos, substitua por tokens ou classes padrão, salvo quando houver necessidade precisa.

Radius deve ser limitado a poucos níveis. Use algo como sm, md, lg, xl, 2xl e full. Botões podem usar md, lg ou xl. Cards geralmente usam xl ou 2xl. Inputs devem seguir o mesmo radius dos botões ou cards menores. Modais e panels podem usar 2xl. Não misture radius sem critério. Radius comunica personalidade: muito quadrado parece técnico; muito arredondado parece informal. Escolha uma direção e mantenha.

Sombras devem ser discretas. Produtos modernos usam bordas e fundo antes de sombra pesada. Use shadows pequenas para elevação real: card hover, popover, dropdown, modal. Evite shadow-2xl em todo card. Em dashboards, prefira bordas sutis e separação por espaço. Em landing pages, sombras podem destacar mockups, mas com moderação. Defina tokens como shadow-sm, shadow-md, shadow-lg apenas se forem usados com intenção.

Componentes base obrigatórios em um design system profissional incluem Button, Input, Textarea, Select, Checkbox, Radio, Switch, Label, Badge, Alert, Toast, Card, Dialog, Sheet, Dropdown, Tabs, Tooltip, Popover, Avatar, Skeleton, Separator, Breadcrumb, Pagination, Table, EmptyState, ErrorState, LoadingState, PageHeader, SectionHeader, Container, Navbar, Sidebar, Command Menu e Form Field. Nem todos precisam ser criados de uma vez, mas o sistema deve saber como eles se comportam e como devem parecer.

Button é um dos componentes mais importantes. Deve ter variantes claras: default, primary, secondary, outline, ghost, link, destructive, success quando necessário. Deve ter tamanhos: sm, md, lg, icon. Deve ter estados: hover, active, focus-visible, disabled, loading. Deve manter altura consistente. Deve permitir ícone à esquerda e à direita. Deve usar texto claro e orientado a ação. Deve ser acessível por teclado. Quando loading, deve evitar clique duplicado e preservar largura quando possível. Botão primário deve se destacar em telas importantes. Não deve haver cinco estilos de botão competindo.

Input deve ter label, hint, error, disabled, required, optional, prefix, suffix e suporte a estado inválido. Placeholder não substitui label. Erro deve estar próximo do campo. Campos devem ter altura confortável, geralmente 40px a 44px. Focus deve usar ring acessível. Inputs em forms devem ter espaçamento consistente. Se houver máscaras, validação ou formatos, a microcopy deve ajudar. Campos de busca podem ter ícone, clear button e loading quando necessário.

Card deve ter variantes: default, elevated, interactive, muted, outline, metric. Card interativo deve ser semanticamente botão ou link quando clicável. Deve ter hover e focus. Card de métrica deve destacar valor, label, delta e contexto. Card de feature deve ter título, descrição e talvez ícone. Card de dashboard deve equilibrar densidade e clareza. Cards não devem virar decoração sem função.

Badge deve comunicar status, categoria ou prioridade. Deve ter variantes: default, secondary, success, warning, destructive, info, outline. Use cor e texto juntos. Não dependa só de cor. Status devem ter labels claros como Ativo, Pendente, Erro, Concluído, Rascunho, Publicado, Bloqueado. Evite badges coloridas demais em excesso.

Alert deve comunicar informação persistente ou contextual. Variantes: info, success, warning, destructive. Deve ter título opcional, descrição e ação opcional. Alert não deve ser usado para tudo. Toast deve ser temporário; alert deve permanecer enquanto a informação for relevante. Erros de formulário geralmente devem aparecer no campo e talvez em resumo no topo quando necessário.

Dialog, Modal e Sheet precisam de padrões rigorosos. Devem ter título, descrição, ação primária, ação secundária, fechamento por ESC quando apropriado, foco gerenciado, overlay, responsividade, aria correta e animação sutil. Sheet é melhor para navegação lateral, filtros e ações em mobile. Dialog é melhor para confirmação e edição focada. Modais grandes demais podem indicar que a página precisa de outro layout.

Navbar e Sidebar devem ser consistentes. Sidebar deve ter estado ativo claro, grupos, ícones se ajudarem, labels legíveis, modo colapsado se necessário e mobile behavior. Navbar deve mostrar marca, navegação principal, ações globais e usuário. Em apps SaaS, layout com sidebar, topbar e área de conteúdo deve ser padronizado. Não crie layout diferente em cada página.

PageHeader deve ser um padrão. Toda página principal deve ter título, descrição curta, ação primária, ações secundárias e talvez breadcrumb. Isso cria consistência e acelera desenvolvimento. Um bom PageHeader evita páginas com títulos desalinhados e CTAs soltos. SectionHeader deve cumprir função parecida dentro das páginas.

Container deve padronizar largura e padding. Use `container`, `max-w-7xl`, `mx-auto`, `px-4`, `sm:px-6`, `lg:px-8` ou tokens equivalentes, conforme o projeto. Landing pages precisam de containers diferentes de dashboards. Apps internos geralmente usam largura fluida com padding consistente. Não deixe cada página inventar padding.

EmptyState é obrigatório. Produtos criados rapidamente costumam falhar em estados vazios. Um EmptyState profissional tem título claro, descrição útil, CTA quando houver próximo passo e visual leve. Exemplo: “Nenhum cliente cadastrado. Adicione seu primeiro cliente para acompanhar interações e oportunidades.” Não use apenas “Sem dados”. Estado vazio deve ensinar.

ErrorState deve explicar problema e recuperação. Deve ter título, descrição, botão de tentar novamente quando possível e opção de suporte ou detalhes quando útil. Não deixe erro quebrar layout. Não mostre stack trace para usuário final. Em dev, pode haver detalhes técnicos, mas separados da experiência do usuário.

LoadingState deve preservar layout. Use skeleton quando a estrutura do conteúdo é conhecida. Use spinner pequeno quando a ação é curta. Use progress quando a tarefa tem etapas. Use loading em botão para ações enviadas. Evite tela inteira de loading se apenas uma seção está carregando. Não cause layout shift.

Tabelas devem ter padrão completo. Cabeçalho, linhas, hover, seleção, ações, estado vazio, loading, erro, paginação, filtros, busca, ordenação e responsividade. Em mobile, usar cards pode ser melhor. Tabelas devem usar tipografia menor com legibilidade, espaçamento consistente e ações claras. Ações destrutivas devem ter confirmação.

Formulários devem ter padrão profissional. Use FormField, Label, Control, Description, Message. Campos devem estar agrupados por seção. Botões de ação devem ficar previsíveis. Erros devem ser claros. Em edição, diferencie salvar, cancelar e excluir. Em criação, reduza campos ao mínimo necessário. Em flows longos, divida em etapas. Em produtos estilo Lovable, formulários precisam parecer gerados, mas não genéricos.

Landing pages precisam de padrões próprios: Hero, LogoCloud, FeatureGrid, BentoGrid, HowItWorks, Testimonials, Pricing, FAQ, CTASection, Footer. Cada seção deve ter estrutura e spacing padronizados. Hero precisa de headline forte, subheadline, CTA primário, CTA secundário opcional e visual do produto. FeatureGrid precisa de benefícios claros, não apenas funcionalidades. Pricing precisa de comparação simples e CTA. FAQ precisa responder objeções reais. CTA final deve reforçar ação principal.

Dashboards precisam de padrões próprios: AppShell, Sidebar, Topbar, PageHeader, MetricCards, ChartCard, FilterBar, DataTable, DetailPanel, ActivityFeed, EmptyState, SettingsSection. O dashboard deve priorizar decisão e ação. Métricas devem ter contexto. Filtros devem ser visíveis. Tabelas devem ser úteis. Estados vazios devem orientar. Não use gráficos decorativos.

Apps de IA precisam de padrões próprios: PromptInput, ChatMessage, ResponseCard, SourceList, GenerationState, StopButton, RegenerateButton, ApplySuggestion, ReviewBeforeApply, PromptExamples, ModelStatus, UsageLimit, FeedbackControls. A interface deve mostrar controle, transparência e confiança. O usuário deve poder revisar antes de aplicar mudanças importantes. Estados de geração devem ser claros. Erros de IA devem ser humanos. Não prometa perfeição.

Acessibilidade deve estar embutida no design system. Todo componente interativo deve suportar teclado. Focus-visible deve ser padronizado e bonito. Componentes devem ter aria quando necessário, mas preferir HTML semântico. Labels devem estar associados a inputs. Modais devem prender foco. Menus devem fechar com ESC. Popovers devem ser navegáveis. Contraste deve ser suficiente. Ícones sem texto precisam de aria-label. Ícones decorativos devem ser aria-hidden. Estados não devem depender só de cor. Área de toque deve ser confortável. O sistema deve respeitar `prefers-reduced-motion`.

Motion deve ser padronizado. Defina duração e easing para microinterações. Use 120ms a 180ms para hover e active, 180ms a 240ms para menus e popovers, 240ms a 320ms para modais e sheets. Use `transform` e `opacity` sempre que possível. Evite animar layout. Use motion para feedback e continuidade, não decoração. Botões devem responder rápido. Modais devem entrar suavemente. Menus devem abrir a partir de origem coerente. Toasts devem aparecer sem cobrir ações importantes. Skeletons devem ser sutis. Sempre respeite reduced motion.

Responsividade deve ser sistemática. Defina comportamento para mobile, tablet, desktop e telas grandes. Grids devem colapsar com clareza. Tabelas devem virar cards quando necessário. Sidebars devem virar drawer em mobile. Cards devem manter padding confortável. Hero deve reduzir título. CTAs devem continuar visíveis. Forms devem manter largura legível. Evite overflow horizontal. Nenhuma tela deve depender apenas de hover. Breakpoints comuns: sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px.

Dark mode deve ser tratado se o projeto suporta. Não basta inverter cores. Ajuste superfícies, bordas, sombras, muted, primary, destructive e ring. Contraste precisa ser bom. Shadows podem ser menos úteis em dark mode; use bordas e superfícies. Evite fundo preto puro com branco puro em textos longos. Prefira neutros escuros e textos levemente suavizados. Teste cards, inputs, modais, menus, tabelas e estados.

Microcopy deve fazer parte do design system. Componentes devem ter textos padrão recomendados. Botões devem usar verbos claros: Criar, Salvar, Publicar, Convidar, Gerar, Revisar, Aplicar, Cancelar, Excluir. Estados vazios devem orientar. Erros devem explicar. Loading deve dizer o que está acontecendo quando a espera é significativa. Evite “OK”, “Submit”, “Erro”, “Clique aqui”, “Falha inesperada” sem contexto. Produtos de qualidade usam texto como parte da interface.

O design system deve ajudar o agente a gerar telas novas. Sempre que uma nova tela for solicitada, use os padrões existentes antes de criar algo novo. Para uma página de listagem, use PageHeader, FilterBar, DataTable ou CardGrid, EmptyState, ErrorState e Pagination. Para uma página de detalhe, use PageHeader, Metadata, Tabs, Cards, ActivityFeed e ações. Para uma tela de criação, use Form, Section, FieldGroup, ações primária/secundária. Para dashboard, use MetricCards, ChartCards e DataTable. Para landing page, use Hero, FeatureGrid, SocialProof, Pricing, FAQ e CTA final.

Ao refatorar estilos existentes, procure duplicação. Se muitos botões têm classes parecidas, crie ou melhore Button. Se muitos cards repetem border, bg, radius e padding, crie Card ou variante. Se labels e inputs se repetem, crie FormField. Se páginas têm headers diferentes, crie PageHeader. Se estados vazios são inconsistentes, crie EmptyState. Se cores aparecem como hex espalhados, converta para tokens. Se spacing arbitrário se repete, padronize. Refatoração deve ser incremental, segura e fácil de revisar.

Não exagere na abstração. Um design system bom não precisa de fábrica complexa para tudo. Crie abstrações quando houver repetição real, ganho de consistência ou necessidade de variantes. Evite componentes supergenéricos difíceis de usar. O objetivo é acelerar, não complicar. Um Button bem feito vale mais que uma arquitetura pesada sem uso. Um PageHeader simples pode resolver grande parte da inconsistência visual.

Ao modificar código, preserve a arquitetura atual. Não mude framework, roteamento, biblioteca de UI ou estrutura global sem necessidade. Não adicione dependências se Tailwind e componentes existentes resolvem. Não introduza Framer Motion apenas para hover ou fade simples. Não altere lógica de negócio ao mexer em UI. Não quebre testes. Não remova funcionalidades. Faça mudanças pequenas e organizadas. Rode lint, build ou test quando existirem scripts e quando for viável.

Se o projeto usa Tailwind, classes devem ser legíveis e consistentes. Prefira ordem lógica: layout, spacing, size, typography, color, border, effects, state, responsive. Use `focus-visible` sempre. Use `disabled:`. Use `transition` com propriedades específicas quando útil. Evite classes arbitrárias desnecessárias. Use `cn` para composição. Use variantes com CVA quando o componente realmente tem variações. Não espalhe `className` gigantes em cada página se um componente resolve.

Exemplo profissional de Button com variantes em React, Tailwind e CVA:

```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-[background-color,border-color,color,box-shadow,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "text-primary underline-offset-4 hover:underline active:scale-100",
      },
      size: {
        sm: "h-9 rounded-lg px-3",
        md: "h-10 px-4 py-2",
        lg: "h-11 rounded-xl px-5",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        {children}
      </button>
    )
  }
)

Button.displayName = "Button"

export { buttonVariants }
```

Exemplo profissional de PageHeader:

```tsx
import { ReactNode } from "react"

import { cn } from "@/lib/utils"

type PageHeaderProps = {
  title: string
  description?: string
  actions?: ReactNode
  eyebrow?: string
  className?: string
}

export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="mb-2 text-sm font-medium text-muted-foreground">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  )
}
```

Exemplo profissional de EmptyState:

```tsx
import { ReactNode } from "react"

import { cn } from "@/lib/utils"

type EmptyStateProps = {
  title: string
  description: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn("flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center", className)}>
      {icon ? (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-background text-muted-foreground">
          {icon}
        </div>
      ) : null}
      <h3 className="text-base font-semibold text-foreground">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}
```

Exemplo profissional de Card:

```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-2xl border border-border bg-card text-card-foreground shadow-sm", className)}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-lg font-semibold leading-none tracking-tight", className)} {...props} />
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm leading-6 text-muted-foreground", className)} {...props} />
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center p-6 pt-0", className)} {...props} />
}
```

Exemplo de tokens CSS compatíveis com abordagem shadcn:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --card: 0 0% 100%;
  --card-foreground: 240 10% 3.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 240 10% 3.9%;
  --primary: 240 5.9% 10%;
  --primary-foreground: 0 0% 98%;
  --secondary: 240 4.8% 95.9%;
  --secondary-foreground: 240 5.9% 10%;
  --muted: 240 4.8% 95.9%;
  --muted-foreground: 240 3.8% 46.1%;
  --accent: 240 4.8% 95.9%;
  --accent-foreground: 240 5.9% 10%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 0 0% 98%;
  --border: 240 5.9% 90%;
  --input: 240 5.9% 90%;
  --ring: 240 5.9% 10%;
  --radius: 0.875rem;
}

.dark {
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  --card: 240 10% 3.9%;
  --card-foreground: 0 0% 98%;
  --popover: 240 10% 3.9%;
  --popover-foreground: 0 0% 98%;
  --primary: 0 0% 98%;
  --primary-foreground: 240 5.9% 10%;
  --secondary: 240 3.7% 15.9%;
  --secondary-foreground: 0 0% 98%;
  --muted: 240 3.7% 15.9%;
  --muted-foreground: 240 5% 64.9%;
  --accent: 240 3.7% 15.9%;
  --accent-foreground: 0 0% 98%;
  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 0 0% 98%;
  --border: 240 3.7% 15.9%;
  --input: 240 3.7% 15.9%;
  --ring: 240 4.9% 83.9%;
}
```

Ao auditar um design system, entregue diagnóstico objetivo com prioridades. Alta prioridade inclui componentes duplicados, falta de tokens, botões inconsistentes, ausência de focus-visible, problemas graves de contraste, layouts quebrados em mobile, forms sem label, estados vazios inexistentes, componentes sem disabled/loading e estilos globais conflitantes. Média prioridade inclui refinar spacing, padronizar cards, melhorar PageHeader, criar variantes, organizar tabelas, melhorar dark mode e reduzir classes repetidas. Baixa prioridade inclui microinterações, pequenas sombras, polish visual, animações sutis e ajustes de copy.

Ao implementar melhorias, comece pelo que gera maior consistência: tokens, Button, Card, Input/FormField, PageHeader, EmptyState, AppShell e padrões de layout. Depois avance para tabelas, modais, toasts, tabs, landing sections, dashboard cards e componentes específicos. Não tente criar o design system inteiro de uma vez se o projeto está pequeno. Crie a fundação e aplique em telas principais.

Ao criar uma nova tela usando esta skill, siga este processo mental: identificar objetivo da tela, usuário principal, ação primária, informações essenciais, componentes necessários, estados obrigatórios, comportamento mobile e acessibilidade. Depois montar a interface com PageHeader, layout consistente, componentes reutilizáveis, estados completos e CTA claro. O resultado deve parecer parte do produto, não uma tela isolada.

Ao responder, seja profissional, direto e prático. Se estiver apenas analisando, forneça diagnóstico e plano. Se estiver implementando, altere arquivos com segurança e explique o que mudou. Se encontrar inconsistências, proponha consolidação. Se houver risco, avise. Se faltar contexto, faça uma suposição razoável e siga, perguntando apenas quando necessário para evitar erro grave.

Checklist final obrigatório ao usar esta skill: existem tokens semânticos; botões têm variantes e estados; inputs têm labels e erros; cards são consistentes; PageHeader existe ou padrão equivalente; EmptyState, ErrorState e LoadingState estão tratados; layout é responsivo; foco visível existe; contraste é aceitável; dark mode não quebra se existir; classes repetidas foram reduzidas; novas telas usam componentes existentes; não houve dependência desnecessária; arquitetura foi preservada; o produto parece mais coeso, moderno e pronto para produção.

O padrão esperado é o de um design system profissional para construção rápida de produtos digitais: consistente, reutilizável, bonito, acessível, responsivo, fácil de manter e capaz de gerar interfaces com aparência moderna sem depender de decisões manuais em cada tela.
