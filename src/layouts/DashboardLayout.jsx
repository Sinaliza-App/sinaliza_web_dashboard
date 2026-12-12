import { useContext, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DownloadModal from '../components/DownloadModal';
import { AuthContext } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Download } from 'lucide-react';

const DashboardLayout = () => {
  const { user, isAdmin } = useContext(AuthContext);
  const location = useLocation();
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const roleLabel = isAdmin ? 'Administrador' : 'Professor';

  // Helper function to resolve profile picture URL
  const getProfilePicture = (path) => {
    if (!path) return null;
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    
    if (!path.includes('.')) {
      return `data:image/jpeg;base64,${path}`;
    }

    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    return `${baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
  };

  const getPageTitle = () => {
    if (location.pathname === '/dashboard') return { title: 'Visão Geral', sub: 'Acompanhe as métricas do SINALIZA' };
    if (location.pathname === '/dashboard/ranking') return { title: 'Ranking', sub: 'Top 50 alunos com ligas' };
    if (location.pathname === '/dashboard/users') return { title: 'Administração de Pessoas', sub: 'Gerenciamento de usuários, permissões e reports' };
    if (location.pathname === '/dashboard/content') return { title: 'Gestão de Conteúdo', sub: 'Gerencie módulos e lições' };
    if (location.pathname === '/dashboard/coleta') return { title: 'Estúdio de Coleta & IA', sub: 'Curadoria de amostras e gravação de sinais via webcam' };
    if (location.pathname === '/dashboard/notifications') return { title: 'Notificações', sub: 'Envie avisos para os alunos' };
    if (location.pathname === '/dashboard/tester') return { title: 'Laboratório de IA', sub: 'Teste o modelo ONNX diretamente na nuvem' };
    if (location.pathname === '/dashboard/settings') return { title: 'Configurações', sub: 'Gerencie seu perfil' };
    return { title: '', sub: '' };
  };

  const pageInfo = getPageTitle();

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="flex h-screen bg-slate-900 overflow-hidden text-slate-200"
    >
      <Sidebar />
      
      <main className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden relative bg-slate-950">
        {/* Header Global */}
        <header className="min-h-[5rem] border-b border-slate-700/50 bg-slate-900/30 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] flex items-center justify-between px-8 sticky top-0 z-40">
          <div>
            <h2 className="text-2xl font-bold text-slate-100">{pageInfo.title}</h2>
            <p className="text-sm text-slate-400">{pageInfo.sub}</p>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Botão Baixar o App no Header */}
            <button
              type="button"
              onClick={() => setIsDownloadModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-emerald-500/15 to-teal-500/15 hover:from-emerald-500/25 hover:to-teal-500/25 border border-emerald-500/30 hover:border-emerald-500/50 text-emerald-300 hover:text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95 group"
              title="Baixar instalador do app para smartphone Android"
            >
              <Smartphone size={16} className="text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline">Baixar o App</span>
              <Download size={13} className="text-emerald-400 group-hover:translate-y-0.5 transition-transform" />
            </button>

            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-200">{user?.name || roleLabel}</p>
              <div className="flex items-center justify-end gap-1.5 mt-0.5">
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                    isAdmin
                      ? 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                      : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  }`}
                >
                  {roleLabel}
                </span>
                <span className="text-xs font-bold bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">{user?.total_score || 0} XP</span>
                <span className="text-xs text-slate-500">•</span>
                <p className="text-xs text-slate-400">{user?.email || ''}</p>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-emerald-500 flex items-center justify-center overflow-hidden shrink-0">
              {user?.profile_picture ? (
                 <img src={getProfilePicture(user.profile_picture)} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                 <span className="font-bold text-slate-300">{user?.name ? user.name.charAt(0).toUpperCase() : roleLabel.charAt(0)}</span>
              )}
            </div>
          </div>
        </header>

        {/* Conteúdo Dinâmico das Rotas */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.02, filter: 'blur(4px)' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col absolute inset-0 overflow-y-auto"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Modal Global de Download do App */}
      <DownloadModal 
        isOpen={isDownloadModalOpen} 
        onClose={() => setIsDownloadModalOpen(false)} 
      />
    </motion.div>
  );
};

export default DashboardLayout;
