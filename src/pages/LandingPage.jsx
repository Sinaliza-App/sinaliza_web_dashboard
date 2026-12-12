import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Smartphone,
  Download,
  Cpu,
  Layers,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  Sparkles,
  BookOpen,
  Users,
  GraduationCap,
  Camera,
  Database,
  Menu,
  X,
  Code2,
  Server,
  Brain,
  Lock,
} from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import DownloadModal from '../components/DownloadModal';

const GITHUB_ORG_URL = 'https://github.com/orgs/Sinaliza-App/repositories';

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

const HERO_METRICS = [
  {
    value: '27 classes',
    label: 'Alfabeto estático (MLP)',
    detail: 'Letras de A a Z + Ç com validação imediata.',
  },
  {
    value: '31 sinais',
    label: 'Sinais dinâmicos (LSTM)',
    detail: 'Sequências em janelas de 30 quadros de movimento.',
  },
  {
    value: '258 pontos',
    label: 'Rastreamento unificado',
    detail: '33 pontos de postura (×4) e 21 pontos por mão (×3).',
  },
  {
    value: '100% local',
    label: 'Edge AI & WebAssembly',
    detail: 'Inferência via ONNX Runtime no celular e no navegador.',
  },
];

const NAV_ITEMS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#pilares', label: 'Arquitetura' },
  { href: '#ia', label: 'Como a IA Funciona' },
  { href: '#equipe', label: 'Equipe' },
];

const PILLARS = [
  {
    id: 'mobile',
    badge: 'Pilar 01 • Dispositivos Móveis',
    title: 'App Mobile Android (Flutter)',
    description:
      'Aplicativo gamificado para estudantes praticarem LIBRAS com trilhas progressivas, quizzes teóricos, dicionário de sinais e desafios práticos pela câmera.',
    highlights: [
      'IA embarcada 100% local com ONNX Runtime, Hand Landmarker e Google ML Kit Pose',
      'Funcionamento offline parcial com banco local SQLite (sinaliza.db)',
      'Sistema de XP, ofensivas diárias, ranking global e login com E-mail, Google ou GitHub',
    ],
    icon: Smartphone,
  },
  {
    id: 'web',
    badge: 'Pilar 02 • Portal Web & Laboratório',
    title: 'Portal Web & Testador IA (React + Vite)',
    description:
      'Plataforma pedagógica para professores e administradores gerenciarem conteúdos e turmas, além de testar e coletar sinais diretamente no navegador.',
    highlights: [
      'Visão Geral, Gestão de Conteúdo, Administração de Pessoas, Ranking e Notificações',
      'Testador de Modelos no navegador com MediaPipe Holistic e ONNX Runtime Web (WASM)',
      'Estúdio de Coleta colaborativo com normalização anatômica de coordenadas',
    ],
    icon: Layers,
  },
  {
    id: 'backend',
    badge: 'Pilar 03 • Serviços & MLOps',
    title: 'Backend, MLOps & Banco de Dados',
    description:
      'Camada de serviços responsável por autenticação, regras pedagógicas, documentação de API, curadoria de amostras e armazenamento seguro dos dados.',
    highlights: [
      'API REST em Node.js (Express 5) com documentação interativa Swagger (/api-docs)',
      'Serviço Python / FastAPI para coleta, validação e curadoria de amostras de sinais',
      'PostgreSQL no Supabase com Row Level Security (RLS) para proteção de acesso',
    ],
    icon: Server,
  },
];

const AI_STEPS = [
  {
    step: '01',
    title: 'Captura de 258 pontos corporais e das mãos',
    description:
      'A câmera identifica 33 pontos de postura corporal (x, y, z e visibilidade) e 21 pontos tridimensionais para cada mão. As coordenadas são normalizadas pelo centro e pela largura dos ombros.',
    icon: Camera,
  },
  {
    step: '02',
    title: 'Classificação com redes MLP e LSTM (PyTorch → ONNX)',
    description:
      'Sinais estáticos do alfabeto (27 classes de A a Z + Ç) são analisados por uma rede MLP, enquanto sinais em movimento (31 classes) usam uma rede recorrente LSTM sobre janelas de 30 quadros, exportados em ONNX (opset 14).',
    icon: Brain,
  },
  {
    step: '03',
    title: 'Execução local com privacidade (Edge AI & WASM)',
    description:
      'Os modelos executam no próprio smartphone Android ou no navegador via WebAssembly, evitando envio de vídeo da câmera durante a prática e respeitando os princípios da LGPD.',
    icon: ShieldCheck,
  },
];

const TEAM_MEMBERS = [
  {
    name: 'Emanuel Khalil Fernandes Novaes Angelim',
    role: 'Fullstack',
    summary:
      'Responsável pela arquitetura e desenvolvimento do Portal Web (React/Vite), aplicativo mobile (Flutter), API REST em Node.js/Express e integração com Supabase Auth e PostgreSQL (RLS).',
    tags: ['React + Vite', 'Flutter', 'Node.js / Express 5', 'Supabase RLS'],
    icon: Code2,
  },
  {
    name: 'Luiz Henrique Padilha Cavalcante',
    role: 'Visão Computacional',
    summary:
      'Responsável pelo treinamento e exportação dos modelos neurais (MLP e LSTM em PyTorch/ONNX), pipeline unificado de 258 pontos (MediaPipe/ML Kit), serviço FastAPI e curadoria de dataset.',
    tags: ['PyTorch & ONNX', 'MediaPipe / ML Kit', 'MLP & LSTM', 'Python / FastAPI'],
    icon: Cpu,
  },
];

export default function LandingPage() {
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { signed } = useContext(AuthContext);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'SINALIZA — Ensino de LIBRAS com Inteligência Artificial';
  }, []);

  const portalPath = signed ? '/dashboard' : '/login';
  const portalLabel = signed ? 'Ir para o Dashboard' : 'Acessar Portal Web';
  const navPortalLabel = signed ? 'Dashboard' : 'Portal Web';

  const fadeUpProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.45, ease: 'easeOut' },
      };

  const heroMotionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: 'easeOut' },
      };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-x-hidden">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-emerald-500 focus:text-slate-950 focus:font-bold focus:rounded-xl focus:outline-none focus:ring-2 focus:ring-white"
      >
        Ir para o conteúdo principal
      </a>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <img
              src="/letra_s.png"
              alt="Logo SINALIZA"
              className="w-9 h-9 object-contain drop-shadow-[0_0_12px_rgba(16,185,129,0.45)]"
            />
            <span className="text-lg font-extrabold tracking-tight text-white">SINALIZA</span>
          </a>

          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-lg px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsDownloadModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/60 text-sm font-semibold text-emerald-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Download size={16} aria-hidden="true" />
              <span>Baixar App</span>
            </button>
            <Link
              to={portalPath}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-sm font-bold shadow-[0_0_20px_rgba(16,185,129,0.28)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <span>{navPortalLabel}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Navegação móvel"
            className="md:hidden border-t border-slate-800/80 bg-slate-950/95 px-4 py-4 space-y-3"
          >
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-emerald-400 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-800 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsDownloadModalOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-300 text-sm font-semibold"
              >
                <Download size={16} aria-hidden="true" />
                <span>Baixar App Android (APK)</span>
              </button>
              <Link
                to={portalPath}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-sm font-bold"
              >
                <span>{portalLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="conteudo-principal">
        {/* Section 1 — Hero */}
        <section
          id="inicio"
          aria-labelledby="hero-heading"
          className="relative py-16 sm:py-24 overflow-hidden"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-32 -left-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-[120px]" />
            <div className="absolute top-1/4 -right-24 w-80 h-80 bg-teal-500/15 rounded-full blur-[120px]" />
          </div>

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div {...heroMotionProps} className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <Sparkles size={14} aria-hidden="true" />
                <span>Projeto Acadêmico PIEC 3 • LIBRAS + Edge AI</span>
              </div>

              <h1
                id="hero-heading"
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight"
              >
                Aprenda e ensine LIBRAS com{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  reconhecimento de sinais em tempo real
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                O <strong className="text-white">SINALIZA</strong> é uma plataforma educacional de código aberto que combina um aplicativo Android gamificado com inteligência artificial rodando no próprio dispositivo e um portal web para professores acompanharem conteúdos, métricas e modelos de visão computacional.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setIsDownloadModalOpen(true)}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm sm:text-base shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  <Smartphone size={18} aria-hidden="true" />
                  <span>Baixar App Android (APK)</span>
                </button>

                <Link
                  to={portalPath}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/50 text-white font-semibold text-sm sm:text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <GraduationCap size={18} className="text-emerald-400" aria-hidden="true" />
                  <span>{portalLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>

                <a
                  href={GITHUB_ORG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-600 text-slate-200 hover:text-white font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <GitHubIcon />
                  <span>Repositórios no GitHub</span>
                  <ExternalLink size={14} className="text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <motion.div
              {...heroMotionProps}
              className="lg:col-span-5 bg-slate-900/65 backdrop-blur-2xl border border-slate-700/60 rounded-3xl p-6 sm:p-7 shadow-[0_12px_40px_rgba(0,0,0,0.45)] space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Capacidade Verificada
                  </p>
                  <h2 className="text-lg font-bold text-white mt-0.5">
                    Pipeline de Visão Computacional
                  </h2>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Cpu size={20} aria-hidden="true" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {HERO_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-4 rounded-2xl bg-slate-800/45 border border-slate-700/40 space-y-1"
                  >
                    <div className="text-xl font-extrabold text-emerald-300">{metric.value}</div>
                    <div className="text-xs font-semibold text-white">{metric.label}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 2 — Sobre o Projeto */}
        <section
          id="sobre"
          aria-labelledby="sobre-heading"
          className="py-16 sm:py-20 border-t border-slate-900"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUpProps} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Sobre o Projeto
                </p>
                <h2 id="sobre-heading" className="text-2xl sm:text-3xl font-extrabold text-white">
                  Inclusão e acessibilidade em LIBRAS com prática guiada e apoio docente
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Aprender Língua Brasileira de Sinais exige prática visual contínua e retorno imediato. Muitos materiais tradicionais são apenas expositivos, sem validar se o gesto está sendo executado corretamente.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-6 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <BookOpen size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Para Estudantes</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    No celular Android, o aluno percorre trilhas por módulo, consulta o dicionário visual, responde quizzes e realiza desafios práticos com a câmera validando letras e sinais em tempo real, mesmo offline em partes do conteúdo.
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-300">
                    <Lock size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Privacidade & Gestão Docente</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Professores acompanham o progresso e gerenciam lições no Portal Web. Durante os treinos práticos, o vídeo da câmera não é enviado nem armazenado em servidores externos, mantendo conformidade com a LGPD.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 3 — Arquitetura em 3 Pilares */}
        <section
          id="pilares"
          aria-labelledby="pilares-heading"
          className="py-16 sm:py-20 border-t border-slate-900"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <motion.div {...fadeUpProps} className="max-w-3xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Arquitetura do Sistema
              </p>
              <h2 id="pilares-heading" className="text-2xl sm:text-3xl font-extrabold text-white">
                Três pilares integrados do dispositivo móvel ao banco de dados
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Cada camada do SINALIZA foi projetada para dividir responsabilidades com clareza: execução rápida no celular do estudante, gestão pedagógica no navegador e curadoria segura na nuvem.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <motion.article
                    key={pillar.id}
                    {...fadeUpProps}
                    className="p-6 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 hover:border-emerald-500/40 transition-colors flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          {pillar.badge}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
                          <Icon size={20} aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{pillar.description}</p>
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-slate-800/80">
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2
                            size={16}
                            className="text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4 — Como a Inteligência Artificial Funciona */}
        <section
          id="ia"
          aria-labelledby="ia-heading"
          className="py-16 sm:py-20 border-t border-slate-900"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <motion.div {...fadeUpProps} className="max-w-3xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Inteligência Artificial & Edge Computing
              </p>
              <h2 id="ia-heading" className="text-2xl sm:text-3xl font-extrabold text-white">
                Como a IA reconhece sinais sem gravar vídeo
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Em vez de enviar imagens pesadas para servidores remotos, o sistema transforma a movimentação das mãos e da postura em coordenadas numéricas leves e executa redes neurais compactas localmente.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {AI_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    {...fadeUpProps}
                    className="p-6 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-emerald-300 border border-slate-700">
                        Passo {item.step}
                      </span>
                      <Icon size={20} className="text-emerald-400" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              {...fadeUpProps}
              className="p-5 sm:p-6 rounded-3xl bg-slate-900/50 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Database size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Testador IA e Estúdio de Coleta no Portal Web
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    Professores e avaliadores podem validar os modelos ONNX em tempo real diretamente pelo navegador acessando o Portal Web.
                  </p>
                </div>
              </div>
              <Link
                to={portalPath}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <span>{portalLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Section 5 — Equipe & Código Aberto */}
        <section
          id="equipe"
          aria-labelledby="equipe-heading"
          className="py-16 sm:py-20 border-t border-slate-900"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <motion.div {...fadeUpProps} className="max-w-3xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Equipe & Código Aberto
              </p>
              <h2 id="equipe-heading" className="text-2xl sm:text-3xl font-extrabold text-white">
                Quem desenvolveu o SINALIZA
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Projeto desenvolvido na disciplina PIEC 3 com foco em acessibilidade, engenharia de software e visão computacional aplicada ao ensino de LIBRAS.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TEAM_MEMBERS.map((member) => {
                const Icon = member.icon;
                return (
                  <motion.article
                    key={member.name}
                    {...fadeUpProps}
                    className="p-6 sm:p-7 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          <Users size={13} aria-hidden="true" />
                          <span>{member.role}</span>
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-white">{member.name}</h3>
                      </div>
                      <div className="w-11 h-11 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">{member.summary}</p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {member.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-200 border border-slate-700/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <motion.div
              {...fadeUpProps}
              className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900/90 to-emerald-950/30 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Repositório Público
                </p>
                <h3 className="text-xl font-bold text-white">
                  Código-fonte aberto na organização Sinaliza-App
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Consulte os repositórios do aplicativo Flutter, do portal web React/Vite e do backend de visão computacional e MLOps diretamente no GitHub.
                </p>
                <p className="text-xs font-mono text-emerald-300 break-all">{GITHUB_ORG_URL}</p>
              </div>

              <a
                href={GITHUB_ORG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-[0_0_25px_rgba(16,185,129,0.28)] shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <GitHubIcon />
                <span>Acessar GitHub do Projeto</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <img src="/letra_s.png" alt="Logo SINALIZA" className="w-7 h-7 object-contain" />
              <span className="font-extrabold text-white tracking-tight">SINALIZA</span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                PIEC 3
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Plataforma educacional para ensino de LIBRAS com processamento local de câmera durante a prática, em conformidade com a LGPD (Lei nº 13.709/2018).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-slate-300">
            <a href="#inicio" className="hover:text-emerald-400 transition-colors">
              Início
            </a>
            <Link to={portalPath} className="hover:text-emerald-400 transition-colors">
              {navPortalLabel}
            </Link>
            <button
              type="button"
              onClick={() => setIsDownloadModalOpen(true)}
              className="hover:text-emerald-400 transition-colors"
            >
              Baixar APK
            </button>
            <a
              href={GITHUB_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <span>GitHub</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <DownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />
    </div>
  );
}
