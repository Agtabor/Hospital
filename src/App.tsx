import { useEffect, useState, ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  ArrowRight, 
  ChevronDown, 
  MessageSquare, 
  Home, 
  Activity, 
  ClipboardList, 
  Hospital, 
  UserPlus, 
  Eye, 
  DollarSign, 
  Check, 
  Lock, 
  Shield, 
  ShieldCheck, 
  UserCheck, 
  Search, 
  Monitor, 
  TrendingDown,
  Globe,
  Smartphone,
  Layout,
  Users
} from 'lucide-react';

const Reveal = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);


export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: 'O Problema', id: 'diagnostico' },
    { label: 'Comunicação', id: 'comunicacao' },
    { label: 'Os 7 Módulos', id: 'modulos' },
    { label: 'Fases', id: 'fases' },
    { label: 'Segurança', id: 'seguranca' },
  ];

  return (
    <div className="min-h-screen selection:bg-brand-500 selection:text-white" id="inicio">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-500 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* NAVIGATION */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md py-3 border-slate-200 shadow-lg' 
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a 
            href="#inicio" 
            className={`font-display font-black text-2xl group transition-colors duration-300 ${
              isScrolled ? 'text-brand-900' : 'text-white'
            }`}
          >
            HCSA<span className="text-brand-500 group-hover:animate-pulse">.</span>Digital
          </a>

          {/* Desktop Menu */}
          <div className={`hidden md:flex lg:gap-10 md:gap-6 items-center text-[11px] lg:text-sm font-bold uppercase tracking-widest transition-colors duration-300 ${
            isScrolled ? 'text-slate-700' : 'text-white/80'
          }`}>
            {[
              { label: 'O Problema', id: 'diagnostico' },
              { label: 'Comunicação', id: 'comunicacao' },
              { label: 'Os 6 Módulos', id: 'modulos' },
              { label: 'Fases', id: 'fases' },
              { label: 'Segurança', id: 'seguranca' },
            ].map((item) => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className={`hover:text-brand-500 transition-all relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-500 after:transition-all hover:after:w-full`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`md:hidden p-2 focus:outline-none transition-colors duration-300 ${
              isScrolled ? 'text-slate-900' : 'text-white'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-1 w-full bg-current rounded-full transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`h-1 w-full bg-current rounded-full transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-1 w-full bg-current rounded-full transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu Backdrop */}
        <motion.div 
          className={`md:hidden fixed inset-0 bg-white z-[41] flex flex-col items-center justify-center gap-8 ${isMobileMenuOpen ? 'flex' : 'hidden'}`}
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: isMobileMenuOpen ? 1 : 0, x: isMobileMenuOpen ? 0 : '100%' }}
        >
          {[
            { label: 'O Problema', id: 'diagnostico' },
            { label: 'Comunicação', id: 'comunicacao' },
            { label: 'Os 6 Módulos', id: 'modulos' },
            { label: 'Fases', id: 'fases' },
            { label: 'Segurança', id: 'seguranca' },
          ].map((item) => (
            <a 
              key={item.id} 
              href={`#${item.id}`} 
              className="text-3xl font-display font-black text-brand-900"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button 
            className="mt-8 text-slate-400 font-bold uppercase text-xs tracking-widest"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Fechar ×
          </button>
        </motion.div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-brand-900 via-[#0a3d2e] to-slate-950 pt-16">
        <div className="absolute inset-0 z-0 text-white">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-900/40 rounded-full blur-3xl animate-pulse delay-700" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-8 md:py-12">
          <Reveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight">
              O Hospital Santana no <em className="not-italic text-white">centro da transformação digital</em>
            </h1>
          </Reveal>
          
          <Reveal delay={0.2}>
            <p className="text-base md:text-lg text-slate-200 mb-8 max-w-2xl mx-auto leading-relaxed">
              Uma estratégia para reduzir o défict, organizar a casa e humanizar o atendimento. Separamos o contato com o paciente da operação interna, trazendo segurança jurídica e novas fontes de receita.
            </p>
          </Reveal>
          
          <Reveal delay={0.3}>
            <a 
              href="#diagnostico" 
              className="group inline-flex items-center gap-3 bg-brand-500 hover:bg-brand-600 text-white font-bold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-500/30 text-sm md:text-base"
            >
              Conhecer a solução
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </a>
          </Reveal>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 animate-bounce">
          <ChevronDown className="w-8 h-8" />
        </div>
      </section>

      {/* DIAGNÓSTICO / PROBLEMAS */}
      <section id="diagnostico" className="py-24 bg-white relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-brand-700 text-sm font-black tracking-[0.2em] uppercase mb-4">O Cenário Atual</div>
            <h2 className="text-4xl md:text-5xl text-slate-950 mb-6 max-w-2xl">Onde o hospital perde eficiência (e dinheiro)</h2>
            <p className="text-lg text-slate-700 max-w-2xl mb-16 leading-relaxed font-medium">
              O diagnóstico das reuniões de abril revelou que os maiores gargalos não são falta de esforço, mas ferramentas que não protegem a instituição.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Smartphone className="text-red-600"/>, title: "Tudo pelo WhatsApp", desc: "Cada setor tem um número diferente, gerenciado em aparelhos pessoais. Documentos se perdem, históricos somem e dados de pacientes trafegam sem segurança.", stat: "Risco ativo de LGPD", color: "red" },
              { icon: <ClipboardList className="text-amber-600"/>, title: "Agendamento 100% manual", desc: "A equipe do Centro de Diagnóstico acumula agendamento, atendimento presencial, faturamento e entrega de resultados — tudo via WhatsApp e telefone. Pacientes agendam e não comparecem.", stat: "Alta taxa de no-show", color: "amber" },
              { icon: <UserPlus className="text-brand-700"/>, title: "Escassez de profissionais", desc: "O Residencial Bem Viver tem fila de espera e espaço para crescer, mas a expansão está parada por falta de cuidadoras. Todo o processo de contratação é manual.", stat: "Expansão paralisada", color: "brand" },
              { icon: <Eye className="text-blue-600"/>, title: "Serviços invisíveis", desc: "Muitos serviços e exames disponíveis são desconhecidos até mesmo por membros da própria equipe. Sem essa clareza interna, o hospital perde a oportunidade de reter o paciente.", stat: "Receita perdida", color: "blue" },
              { icon: <TrendingDown className="text-red-700"/>, title: "Pressão financeira real", desc: "Projeção de R$ 1,9 milhão de prejuízo no ano. Tabela SUS defasada, clínica médica deficitária. Cada processo ineficiente custa dinheiro que o hospital não tem.", stat: "R$ 1,9 mi de déficit projetado", color: "red" }
            ].map((problem, i) => (
              <div key={i}>
                <Reveal delay={i * 0.1}>
                  <div className="group relative bg-slate-50 border border-slate-100 p-8 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-red-500 to-amber-500 rounded-t-2xl opacity-80" />
                    <div className="w-12 h-12 bg-white flex items-center justify-center rounded-xl mb-6 shadow-sm">
                      {problem.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{problem.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">{problem.desc}</p>
                    <span className={`inline-block px-3 py-1 bg-${problem.color}-100 text-${problem.color}-700 text-[10px] font-bold uppercase rounded-md`}>
                      {problem.stat}
                    </span>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CANAIS DE COMUNICAÇÃO */}
      <section id="comunicacao" className="py-24 bg-slate-50 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-brand-700 text-sm font-black tracking-[0.2em] uppercase mb-4">A Grande Evolução v3.0</div>
            <h2 className="text-4xl md:text-5xl text-slate-950 mb-6">Fim da dependência única do WhatsApp</h2>
            <p className="text-lg text-slate-700 max-w-2xl mb-16 font-medium">
              A arquitetura v3.0 elimina a sobrecarga de informações dispersas. Organizamos o fluxo para que a equipe não fique refém de uma única plataforma pessoal, trazendo clareza e agilidade para o hospital.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Reveal delay={0.1}>
              <div className="h-full bg-linear-to-br from-brand-900 to-brand-700 p-10 rounded-3xl text-white shadow-lg">
                <div className="w-14 h-14 bg-white/10 flex items-center justify-center rounded-2xl mb-8">
                  <MessageSquare className="w-8 h-8 text-brand-300" />
                </div>
                <h3 className="text-2xl font-bold mb-1">WhatsApp Oficial</h3>
                <p className="text-white/60 text-sm font-medium mb-8">Canal externo — para o paciente</p>
                <ul className="space-y-4">
                  {["Um único número oficial do HCSA", "Agendamento inteligente com IA", "Confirmação automática de consulta", "Envio de resultados de exames", "Pesquisa de satisfação pós-atendimento", "Atendimento humanizado de retaguarda"].map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-white/80 pb-4 border-b border-white/10 last:border-0 last:pb-0">
                      <Check className="w-5 h-5 text-brand-400 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="h-full bg-linear-to-br from-slate-900 to-blue-900 p-10 rounded-3xl text-white shadow-lg">
                <div className="w-14 h-14 bg-white/10 flex items-center justify-center rounded-2xl mb-8">
                  <Home className="w-8 h-8 text-blue-300" />
                </div>
                <h3 className="text-2xl font-bold mb-1">HCSA Conecta</h3>
                <p className="text-white/60 text-sm font-medium mb-8">Canal interno — para a equipe</p>
                <ul className="space-y-4">
                  {["Comunicador próprio sob medida", "Canais por setor (CD, Faturamento...)", "Mensagens, áudios e documentos", "Menções (@fulano) com notificação push", "Busca rápida no histórico", "Funciona no celular e computador"].map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-white/80 pb-4 border-b border-white/10 last:border-0 last:pb-0">
                      <Check className="w-5 h-5 text-blue-400 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="flex justify-center -mt-6 relative z-10">
            <div className="bg-slate-900 text-white text-[10px] font-bold tracking-[0.2em] uppercase px-8 py-3 rounded-full border border-white/10 shadow-xl">
              WhatsApp Pessoal → Desligado Progressivamente
            </div>
          </div>
        </div>
      </section>

      {/* MÓDULOS */}
      <section id="modulos" className="py-24 bg-white relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-brand-700 text-sm font-black tracking-[0.2em] uppercase mb-4">Estrutura Integrada</div>
            <h2 className="text-4xl md:text-5xl text-slate-950 mb-6">Os 6 Módulos de Transformação</h2>
            <p className="text-lg text-slate-700 max-w-2xl mb-16 font-medium font-display">
              Cada módulo é uma peça de um quebra-cabeça que monta o novo HCSA. Alguns focam em trazer receita imediata, outros em organizar o caos operacional.
            </p>
          </Reveal>

          <div className="space-y-1">
            {[
              { 
                num: "01", 
                title: "Site Institucional", 
                desc: "O Hospital Santana visível e profissional na internet. Resolvemos a 'invisibilidade' dos serviços com uma plataforma moderna que destaca a qualidade técnica e o atendimento humanizado.",
                impact: "Atrai novos pacientes e garante que toda a equipe saiba exatamente quais exames o hospital realiza.",
                tags: ["Catálogo de serviços", "Amigo do Hospital", "Residencial Bem Viver", "Referência em cirurgia", "Transparência", "Painel de vagas"] 
              },
              { 
                num: "02", 
                title: "WhatsApp Oficial — Canal do Paciente", 
                desc: "Um único número oficial para todo o HCSA. Uma Inteligência Artificial faz a triagem e o agendamento, mas detecta automaticamente quando o paciente precisa de um humano e transfere com um clique.",
                impact: "Reduz o não-comparecimento (no-show) e libera a equipe da recepção de atender dezenas de mensagens repetitivas.",
                tags: ["Agendamentos on line", "Conversacional", "API Oficial - WABA"] 
              },
              { 
                num: "03", 
                title: "HCSA Conecta — Comunicador Interno", 
                desc: "O comunicador interno do hospital. Separamos as conversas pessoais do trabalho. Canais por setor, busca de documentos e histórico que não se perde quando o funcionário troca de celular.",
                impact: "Segurança total de dados (LGPD) e agilidade na comunicação entre faturamento, enfermagem e recepção.",
                tags: ["Auditável", "Seguro"] 
              },
              { 
                num: "04", 
                title: "Intranet — Painel do Colaborador", 
                desc: "A base de trabalho definitiva. Teremos um painel de suporte de RH para acompanhamento de informações e de TI para abertura de chamados, além de uma central de tarefas no estilo Kanban.",
                impact: "Fim do papel e dos avisos perdidos em grupos. Transparência total para quem trabalha no HCSA.",
                tags: ["Suporte de RH e de TI", "Gestão de escalas inteligentes", "Tarefas internas"] 
              },
              { 
                num: "05", 
                title: "Portal do Paciente — Atendimento Inteligente", 
                desc: "Estudo para integração de sistemas já existentes para oferecer um atendimento otimizado e inteligente ao paciente, evitando sobrecarga da recepção e idas desnecessárias ao hospital.",
                impact: "Melhora a satisfação do paciente (NPS) e reduz filas e burocracia na recepção.",
                tags: ["Formulários", "Pesquisas de Satisfação", "Solicitação de Prontuário", "Exames"] 
              },
              { 
                num: "06", 
                title: "Painel de RH e Recrutamento Inteligente", 
                desc: "O portal de RH servirá para todo o hospital, facilitando a busca por currículos e a triagem inicial, adicionando camadas de inteligência ao recrutamento de novos colaboradores.",
                impact: "Destrava a expansão de todos os setores do hospital, garantindo que os melhores talentos sejam selecionados com agilidade.",
                tags: ["Recrutamento IA", "Triagem de Currículos", "Gestão de Talentos"] 
              }
            ].map((module, i) => (
              <div key={i}>
                <Reveal>
                  <div className="group grid grid-cols-1 md:grid-cols-[100px_1fr] gap-8 py-12 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-4 -mx-4 rounded-xl">
                    <div className="text-5xl font-display font-black text-brand-100 group-hover:text-brand-300 transition-colors">
                      {module.num}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-brand-700 transition-colors">{module.title}</h3>
                      <p className="text-slate-700 text-base mb-4 leading-relaxed max-w-3xl">
                        {module.desc}
                      </p>
                      <div className="bg-brand-50 border-l-4 border-brand-300 p-4 mb-6 max-w-3xl rounded-r-lg">
                        <p className="text-xs font-black text-brand-800 uppercase tracking-widest mb-1">Impacto no Hospital:</p>
                        <p className="text-sm text-brand-900 font-medium">{module.impact}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {module.tags.map((tag) => (
                          <span key={tag} className="text-[10px] font-bold uppercase py-1.5 px-3 rounded-lg bg-white text-slate-600 border border-slate-200">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HCSA CONECTA DETALHADO */}
      <section id="hcsa-conecta" className="py-32 bg-slate-950 text-white relative overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 bg-linear-to-br from-brand-900/20 via-slate-950 to-blue-950/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-brand-400 text-sm font-black tracking-[0.2em] uppercase mb-4 font-display">Em detalhe</div>
            <h2 className="text-5xl md:text-6xl text-white mb-6">HCSA Conecta</h2>
            <p className="text-xl text-slate-300 max-w-2xl mb-20 leading-relaxed font-medium">
              O comunicador interno que resolve a comunicação entre equipes com segurança e agilidade.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <MessageSquare className="w-6 h-6" />, title: "Texto, áudios e anexos", desc: "Seguro, rápido e familiar. Visualize mídias e documentos compartilhados diretamente no aplicativo." },
              { icon: <Users className="w-6 h-6" />, title: "Canais por setor", desc: "CD, Faturamento, Enfermagem... Organização total conforme o organograma do hospital." },
              { icon: <ShieldCheck className="w-6 h-6" />, title: "Segurança Total", desc: "Colaborador saiu da empresa? Acesso bloqueado instantaneamente pelo RH." },
              { icon: <Search className="w-6 h-6" />, title: "Busca no Histórico", desc: "Encontre qualquer mensagem ou arquivo em segundos. Nada mais se perde." },
              { icon: <Smartphone className="w-6 h-6" />, title: "Acesso Multiplataforma", desc: "Disponível via navegador no celular e no computador. Sincronismo em tempo real." },
              { icon: <Monitor className="w-6 h-6" />, title: "Painel de Auditoria", desc: "Controle total para a gestão. Logs de leitura e envio para maior transparência." },
              { icon: <Layout className="w-6 h-6" />, title: "Interface intuitiva", desc: "Baixa curva de aprendizado. Familiaridade do WhatsApp com segurança profissional." },
              { icon: <Globe className="w-6 h-6" />, title: "Nuvem Privada", desc: "Dados não circulam em canais públicos. Toda a inteligência reside sob controle do HCSA." }
            ].map((f, i) => (
              <div key={i}>
                <Reveal delay={i * 0.05}>
                  <div className="h-full bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
                    <div className="text-blue-400 mb-6">{f.icon}</div>
                    <h4 className="font-bold text-lg mb-3">{f.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FASES / CRONOGRAMA */}
      <section id="fases" className="py-32 bg-slate-50 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-brand-700 text-sm font-black tracking-[0.2em] uppercase mb-4">Passo a passo</div>
            <h2 className="text-5xl md:text-6xl text-slate-950 mb-6">Mapa da Implementação</h2>
            <p className="text-xl text-slate-700 max-w-2xl mb-20 font-medium">
              Não é tudo de uma vez. Cada fase entrega valor real e funciona sozinha. A próxima fase expande o que a anterior já construiu.
            </p>
          </Reveal>

          <div className="relative pl-12 md:pl-24 space-y-20">
            <div className="absolute left-6 md:left-12 top-0 bottom-0 w-px bg-slate-200" />
            
            {[
              { phase: "Fase 1 — Fundação", period: "Primeiros 60 dias", items: ["Site público completo", "WhatsApp Oficial (Número único)", "HCSA Conecta MVP", "Trabalhe Conosco"], color: "bg-brand-500" },
              { phase: "Fase 2 — Automação", period: "60 a 120 dias", items: ["Agendamento IA completo", "Intranet do colaborador", "HCSA Conecta v2 (Threads)", "Portal do Paciente", "Triagem de RH com IA"], color: "bg-blue-500" },
              { phase: "Fase 3 — Inteligência", period: "120 a 180 dias", items: ["NPS automatizado", "Dashboards gerenciais (BI)", "Propostas para municípios"], color: "bg-amber-500" }
            ].map((p, i) => (
              <div key={i}>
                <Reveal>
                  <div className="relative">
                    <div className={`absolute -left-[54px] md:-left-[60px] top-2 w-6 h-6 rounded-full border-4 border-white shadow-md ${p.color}`} />
                    <h3 className="text-2xl font-display font-black text-slate-900 mb-1">{p.phase}</h3>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">{p.period}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {p.items.map((item) => (
                        <div key={item} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-sm text-slate-700 font-medium">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRANET EM DETALHE */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:40px_40px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="text-brand-400 text-sm font-black tracking-[0.2em] uppercase mb-4">Módulo 04 em Detalhe</div>
              <h2 className="text-4xl md:text-5xl text-white mb-8">A Intranet: O Coração da Operação</h2>
              <p className="text-lg text-white/70 mb-10 leading-relaxed">
                Mais que um site interno, a Intranet é onde a gestão acontece. Ela centraliza o suporte de RH, a abertura de chamados de TI e uma central de tarefas em Kanban para total controle operacional.
              </p>

              <div className="space-y-6">
                {[
                  { icon: <Monitor className="w-6 h-6" />, title: "Suporte de TI e Chamados", desc: "Abertura e acompanhamento de chamados técnicos. Sistema inteligente que organiza a fila de suporte do hospital." },
                  { icon: <ClipboardList className="w-6 h-6" />, title: "Suporte de RH e Consultas", desc: "Painel para acompanhamento de informações funcionais, documentos e solicitações administrativas da equipe." },
                  { icon: <Layout className="w-6 h-6" />, title: "Central de Tarefas Kanban", desc: "Organização visual de projetos e pendências internas do setor, garantindo que nenhum processo fique parado." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 bg-brand-500/20 flex items-center justify-center rounded-xl text-brand-400">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">{item.title}</h4>
                      <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-4 bg-brand-500/20 blur-3xl rounded-full" />
                <div className="relative bg-slate-900 border border-white/10 p-8 rounded-3xl shadow-2xl">
                  <div className="flex gap-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                  </div>
                  
                  <div className="space-y-6">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">Escala CD - Amanhã</span>
                        <div className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">OK</div>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-full bg-brand-500" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                        <div className="text-2xl font-black text-white mb-1">12</div>
                        <div className="text-[10px] text-white/40 uppercase font-bold tracking-tighter">Chamados Abertos</div>
                      </div>
                      <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                        <div className="text-2xl font-black text-white mb-1">04</div>
                        <div className="text-[10px] text-white/40 uppercase font-bold tracking-tighter">Trocas de Turno</div>
                      </div>
                    </div>

                    <div className="p-4 bg-brand-500/10 rounded-xl border border-brand-500/20">
                      <p className="text-[11px] text-brand-300 font-bold mb-3">Notificação HCSA Conecta:</p>
                      <div className="flex gap-3 items-center">
                        <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-[10px] font-bold text-white">RH</div>
                        <p className="text-[12px] text-white/80 leading-tight">Sua solicitação de férias foi aprovada pela diretoria.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEGURANÇA */}
      <section id="seguranca" className="py-24 bg-white relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-brand-700 text-sm font-black tracking-[0.2em] uppercase mb-4">Blindagem Institucional</div>
            <h2 className="text-4xl md:text-5xl text-slate-950 mb-6">Segurança e LGPD de verdade</h2>
            <p className="text-lg text-slate-700 max-w-2xl mb-16 font-medium">
              Não é apenas técnica, é sobre conformidade legal. Protegemos o hospital contra processos judiciais e vazamentos de dados sensíveis.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Lock />, title: "Dados no controle", desc: "Comunicação e históricos ficam em servidores controlados pelo HCSA, removendo riscos de aparelhos pessoais." },
              { icon: <Shield />, title: "Auditoria Completa", desc: "Logs imutáveis registram quem acessou qual dado e quando, garantindo rastreabilidade total." },
              { icon: <ShieldCheck />, title: "Criptografia", desc: "Dados protegidos em trânsito e em repouso com as tecnologias mais recentes de segurança." },
              { icon: <UserCheck />, title: "Controle de Acesso", desc: "Acesso revogável instantaneamente. Autenticação robusta para todos os níveis de gestão." },
              { icon: <Activity />, title: "Monitoramento", desc: "Painéis de controle de anomalias e tentativas de acesso não autorizadas em tempo real." }
            ].map((f, i) => (
              <div key={i}>
                <Reveal delay={i * 0.1}>
                  <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 h-full">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-brand-600 mb-6 shadow-sm">
                      {f.icon}
                    </div>
                    <h4 className="font-bold text-slate-900 mb-3">{f.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 bg-linear-to-br from-brand-900 to-slate-900 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_60%)] from-brand-500/10" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <Reveal>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-8">
              O HCSA merece uma solução à altura da sua história.
            </h2>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Cada módulo foi desenhado a partir dos problemas reais levantados pela equipe. Não é tecnologia por tecnologia — é tecnologia que liberta pessoas para fazerem o que sabem fazer: cuidar.
            </p>
            <a 
              href="#inicio" 
              className="inline-flex items-center gap-2 bg-white text-brand-900 font-black px-10 py-5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-2xl"
            >
              Voltar ao início
              <ChevronDown className="w-5 h-5 -rotate-180" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-slate-950 text-center">
        <p className="text-slate-600 text-xs font-medium tracking-widest uppercase">
          Agência Tabor · Confidencial · Abril 2026
        </p>
      </footer>
    </div>
  );
}
