'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { 
  Menu, 
  ArrowRight, 
  Leaf, 
  Paintbrush, 
  Droplets, 
  Tag, 
  Users, 
  Gift, 
  Sparkles, 
  LayoutGrid, 
  Calendar, 
  ClipboardList, 
  User,
  Check,
  Star,
  BadgeCheck,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  CreditCard,
  QrCode,
  LogOut,
  Settings,
  ShieldCheck,
  Trash2,
  Edit2,
  Plus,
  Mail,
  Phone,
  MapPin,
  Lock,
  MessageCircle,
  Copy,
  Eye,
  EyeOff,
  AlertCircle,
  ShoppingBag
} from 'lucide-react';
import Image from 'next/image';

// --- Components ---

const BottomNav = ({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) => {
  const tabs = [
    { id: 'home', icon: <Sparkles className="w-6 h-6" />, label: 'Início' },
    { id: 'services', icon: <LayoutGrid className="w-6 h-6" />, label: 'Serviços' },
    { id: 'book', icon: <Calendar className="w-6 h-6" />, label: 'Agendar' },
    { id: 'schedule', icon: <ClipboardList className="w-6 h-6" />, label: 'Agenda' },
    { id: 'profile', icon: <User className="w-6 h-6" />, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full h-24 bg-white/80 backdrop-blur-2xl flex justify-around items-center px-4 pb-safe z-50 shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-[2rem]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex flex-col items-center justify-center transition-all duration-400 ${
            activeTab === tab.id 
              ? 'bg-[#ffdad9] text-[#735c00] rounded-xl px-4 py-1.5 scale-105' 
              : 'text-[#504444] opacity-60 hover:text-[#735c00]'
          }`}
        >
          {tab.icon}
          <span className="text-[10px] uppercase tracking-widest font-semibold mt-1">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = ({ title, onBack, onLogout }: { title: string, onBack?: () => void, onLogout?: () => void }) => (
  <header className="fixed top-0 w-full z-50 bg-[#faf9f8]/70 backdrop-blur-3xl border-b border-outline-variant/10">
    <div className="flex justify-between items-center px-6 h-20 w-full max-w-screen-xl mx-auto">
      <div className="flex items-center gap-4">
        {onBack ? (
          <button onClick={onBack} className="text-[#735c00] hover:opacity-80 transition-opacity p-2">
            <ArrowLeft className="w-6 h-6" />
          </button>
        ) : (
          <button className="text-[#735c00] hover:opacity-80 transition-opacity p-2">
            <Menu className="w-6 h-6" />
          </button>
        )}
        <h1 className="text-xl md:text-2xl font-headline font-bold text-[#735c00] tracking-tighter italic truncate max-w-[150px] md:max-w-none">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        {onLogout && (
          <button onClick={onLogout} className="text-on-surface-variant hover:text-error transition-colors p-2">
            <LogOut className="w-5 h-5" />
          </button>
        )}
        <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/20 shadow-sm">
          <Image 
            src="https://picsum.photos/seed/user/100/100" 
            alt="User Profile" 
            width={40} 
            height={40} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  </header>
);

// --- Screens ---

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const formatWhatsAppLink = (phone: string) => {
  const cleanNumber = phone.replace(/\D/g, '');
  return `https://wa.me/55${cleanNumber}`;
};

const ConfigWarning = () => {
  if (isSupabaseConfigured) return null;
  
  const hasUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL;
  const hasKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  return (
    <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
      <div className="space-y-2">
        <p className="text-sm font-bold text-amber-900">Configuração do Supabase Incompleta</p>
        <p className="text-xs text-amber-700 leading-relaxed">
          O sistema detectou que as seguintes variáveis estão faltando ou são inválidas:
        </p>
        <ul className="text-[10px] space-y-1">
          <li className={`flex items-center gap-2 ${hasUrl ? 'text-green-600' : 'text-red-600 font-bold'}`}>
            {hasUrl ? '✓' : '✗'} NEXT_PUBLIC_SUPABASE_URL {!hasUrl && '(Faltando)'}
          </li>
          <li className={`flex items-center gap-2 ${hasKey ? 'text-green-600' : 'text-red-600 font-bold'}`}>
            {hasKey ? '✓' : '✗'} NEXT_PUBLIC_SUPABASE_ANON_KEY {!hasKey && '(Faltando)'}
          </li>
        </ul>
        <p className="text-[10px] text-amber-600 mt-2 italic">
          Dica: Após adicionar as variáveis no menu &quot;Settings&quot;, o app pode precisar de alguns segundos para atualizar.
        </p>
      </div>
    </div>
  );
};

const ForgotPasswordScreen = ({ onBack }: { onBack: () => void }) => {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      if (!isSupabaseConfigured) {
        setMessage({ type: 'error', text: 'Sistema não configurado.' });
        return;
      }

      const { data, error } = await supabase
        .from('contacts')
        .select('username, email')
        .eq('username', username)
        .single();

      if (error || !data) {
        setMessage({ type: 'error', text: 'Usuário não encontrado em nossa base.' });
      } else {
        setMessage({ 
          type: 'success', 
          text: `Um link de redefinição foi enviado para o e-mail cadastrado deste usuário (Simulação).` 
        });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Erro ao processar solicitação.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-screen flex items-center justify-center bg-[#faf9f8] px-6"
    >
      <div className="w-full max-w-md space-y-8 bg-white p-10 rounded-3xl shadow-2xl border border-outline-variant/10">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={onBack} className="p-2 hover:bg-surface-container rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <h2 className="font-headline text-2xl font-bold text-on-surface italic">Redefinir Senha</h2>
        </div>

        <p className="text-sm text-on-surface-variant leading-relaxed">
          Insira seu nome de usuário para receber as instruções de recuperação no e-mail cadastrado.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {message && (
            <div className={`p-4 rounded-xl flex items-center gap-3 text-sm ${
              message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
            }`}>
              {message.type === 'success' ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              {message.text}
            </div>
          )}

          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
            <input 
              type="text" 
              required
              placeholder="Seu nome de usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Enviando...' : 'Enviar Instruções'}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

const LoginScreen = ({ onLogin, onRegisterClick, onForgotPasswordClick }: { onLogin: (role: 'user' | 'admin', user?: any) => void, onRegisterClick: () => void, onForgotPasswordClick: () => void }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured) {
      setError('O sistema não está configurado corretamente. Por favor, contate o administrador.');
      return;
    }

    setLoading(true);
    try {
      const { data, error: supabaseError } = await supabase
        .from('contacts')
        .select('*')
        .eq('username', username)
        .eq('password', password)
        .single();

      if (supabaseError || !data) {
        setError('Usuário ou senha inválidos. Por favor, tente novamente.');
        return;
      }

      onLogin(data.role as 'user' | 'admin', data);
    } catch (err) {
      console.error('Erro ao fazer login:', err);
      setError('Ocorreu um erro ao tentar entrar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center bg-[#faf9f8] px-6"
    >
      <div className="w-full max-w-md space-y-8 bg-white p-10 rounded-3xl shadow-2xl border border-outline-variant/10">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-headline text-3xl font-bold text-on-surface italic">Bem-vindo ao Ateliê</h2>
          <p className="text-on-surface-variant text-sm">Entre para gerenciar sua beleza</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <ConfigWarning />
          {error && (
            <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
              <input 
                type="text" 
                required
                placeholder="Usuário"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
              <input 
                type={showPassword ? "text" : "password"} 
                required
                placeholder="Palavra-passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-12 py-4 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50 hover:text-primary transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

            <div className="space-y-3">
              <button 
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Entrando...' : 'Entrar no Ateliê'}
              </button>
            <div className="flex items-center justify-center gap-4">
              <button 
                type="button"
                disabled={loading}
                onClick={onForgotPasswordClick}
                className="py-2 text-on-surface-variant/60 font-medium text-sm hover:text-primary transition-all disabled:opacity-50"
              >
                Esqueci a senha
              </button>
              <div className="w-[1px] h-4 bg-outline-variant/30"></div>
              <button 
                type="button"
                disabled={loading}
                onClick={onRegisterClick}
                className="py-2 text-primary font-bold text-sm hover:underline transition-all disabled:opacity-50"
              >
                Criar cadastro
              </button>
            </div>
            </div>
        </form>
      </div>
    </motion.div>
  );
};

const RegisterScreen = ({ onRegister, onBack }: { onRegister: (data: any) => void, onBack: () => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    address: '',
    password: ''
  });
  const [isUsernameEdited, setIsUsernameEdited] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateUsername = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove accents
      .replace(/[^a-z0-9]/g, '.') // Replace non-alphanumeric with dot
      .replace(/\.+/g, '.') // Remove multiple dots
      .replace(/^\.|\.$/g, ''); // Remove leading/trailing dots
  };

  const handleNameChange = (name: string) => {
    const updates: any = { name };
    if (!isUsernameEdited) {
      updates.username = generateUsername(name);
    }
    setFormData({ ...formData, ...updates });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured) {
      setError('O sistema não está configurado corretamente. Por favor, contate o administrador.');
      return;
    }

    setLoading(true);
    try {
      const { data, error: supabaseError } = await supabase
        .from('contacts')
        .insert([{ ...formData, role: 'user' }])
        .select()
        .single();

      if (supabaseError) {
        if (supabaseError.code === '23505') {
          setError('Este usuário ou e-mail já está cadastrado.');
        } else {
          setError('Erro ao realizar cadastro: ' + supabaseError.message);
        }
        return;
      }

      onRegister(data);
    } catch (err) {
      console.error('Erro no cadastro:', err);
      setError('Ocorreu um erro inesperado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="min-h-screen flex items-center justify-center bg-[#faf9f8] px-6"
    >
      <div className="w-full max-w-md space-y-8 bg-white p-10 rounded-3xl shadow-2xl border border-outline-variant/10">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={onBack} className="p-2 hover:bg-surface-container rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <h2 className="font-headline text-2xl font-bold text-on-surface italic">Novo Cadastro</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <ConfigWarning />
          {error && (
            <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
              <input 
                type="text" 
                required
                placeholder="Nome completo *"
                value={formData.name}
                onChange={(e) => handleNameChange(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40"
              />
            </div>
            <div className="relative">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
              <input 
                type="text" 
                required
                placeholder="Nome de usuário (ex: maria.silva) *"
                value={formData.username}
                onChange={(e) => {
                  setIsUsernameEdited(true);
                  setFormData({...formData, username: e.target.value});
                }}
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
              <input 
                type="email" 
                required
                placeholder="E-mail *"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40"
              />
            </div>
            <div className="relative">
              <WhatsAppIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#25D366]" />
              <input 
                type="tel" 
                required
                placeholder="Contato (cel) *"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-[#25D366] transition-all placeholder:text-on-surface-variant/40"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
              <input 
                type="text" 
                placeholder="Endereço (opcional)"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40"
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
              <input 
                type="text" 
                required
                placeholder="Crie uma palavra-passe *"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full pl-12 pr-24 py-4 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40"
              />
              <button
                type="button"
                onClick={() => {
                  if (formData.name && formData.phone) {
                    const firstName = formData.name.split(' ')[0].toLowerCase();
                    const lastDigits = formData.phone.replace(/\D/g, '').slice(-4);
                    const suggested = `${firstName.charAt(0).toUpperCase()}${firstName.slice(1)}${lastDigits}@Atelie`;
                    setFormData({...formData, password: suggested});
                  }
                }}
                disabled={!formData.name || !formData.phone}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-primary/10 text-primary text-[10px] font-bold rounded-lg hover:bg-primary hover:text-white transition-all uppercase tracking-tighter disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Sugerir
              </button>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Cadastrando...' : 'Finalizar Cadastro'}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

const ProfileScreen = ({ userContact, onUpdate }: { userContact: any, onUpdate: (data: any) => void }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(userContact);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (userContact.address) {
      navigator.clipboard.writeText(userContact.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setIsEditing(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-28 pb-32 px-6 max-w-screen-xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-outline-variant/10 text-center space-y-6 sticky top-28">
            <div className="w-32 h-32 rounded-full overflow-hidden mx-auto border-4 border-primary/20 shadow-inner">
              <Image src="https://picsum.photos/seed/profile/200/200" alt="Profile" width={128} height={128} className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="font-headline text-2xl font-bold">{userContact.name}</h2>
              <p className="text-on-surface-variant text-sm uppercase tracking-widest mt-1">Cliente VIP</p>
            </div>
            <div className="pt-6 border-t border-outline-variant/10 flex justify-center gap-6">
              <div className="text-center">
                <p className="font-bold text-primary text-xl">12</p>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold">Visitas</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-primary text-xl">450</p>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold">Pontos</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-outline-variant/10">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-headline text-2xl flex items-center gap-3">
                <span className="w-8 h-[1px] bg-primary"></span>
                Informações de Contato
              </h3>
              {!isEditing && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 text-primary font-bold text-sm hover:underline"
                >
                  <Edit2 className="w-4 h-4" /> Editar
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Nome Completo</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">E-mail</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Telefone</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Endereço</label>
                  <input 
                    type="text" 
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Último Atendimento</label>
                  <input 
                    type="date" 
                    value={formData.lastService}
                    onChange={(e) => setFormData({...formData, lastService: e.target.value})}
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-0 focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="md:col-span-2 flex gap-4 pt-4">
                  <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:opacity-90">Guardar Alterações</button>
                  <button type="button" onClick={() => setIsEditing(false)} className="text-on-surface-variant font-bold px-8 py-3">Cancelar</button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase">E-mail</p>
                    <p className="font-medium">{userContact.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
                    <WhatsAppIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase">WhatsApp</p>
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{userContact.phone}</p>
                      <a 
                        href={formatWhatsAppLink(userContact.phone)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold text-[#25D366] hover:underline uppercase"
                      >
                        Abrir
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl md:col-span-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase">Endereço</p>
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{userContact.address}</p>
                      <button 
                        onClick={handleCopy}
                        className="text-[10px] font-bold text-primary hover:underline uppercase flex items-center gap-1"
                      >
                        {copied ? (
                          <span className="text-success flex items-center gap-1">
                            <Check className="w-3 h-3" /> Copiado!
                          </span>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copiar
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl md:col-span-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase">Último Atendimento</p>
                    <p className="font-medium">{userContact.lastService || 'Nenhum registado'}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-surface-container-high p-8 rounded-3xl">
            <h3 className="font-headline text-xl mb-6">Preferências de Estilo</h3>
            <div className="flex flex-wrap gap-3">
              {['Minimalista', 'Chrome', 'Gel Esculpido', 'Nude', 'Arte Editorial'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-white rounded-full text-xs font-bold border border-outline-variant/20 shadow-sm">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AdminScreen = ({ 
  allContacts, 
  allServices, 
  allProducts,
  onDeleteContact, 
  onUpdateContact,
  onDeleteService,
  onUpdateService,
  onCreateService,
  onDeleteProduct,
  onUpdateProduct,
  onCreateProduct
}: { 
  allContacts: any[], 
  allServices: any[],
  allProducts: any[],
  onDeleteContact: (id: any) => void, 
  onUpdateContact: (id: any, data: any) => void,
  onDeleteService: (id: any) => void,
  onUpdateService: (id: any, data: any) => void,
  onCreateService: (data: any) => void,
  onDeleteProduct: (id: any) => void,
  onUpdateProduct: (id: any, data: any) => void,
  onCreateProduct: (data: any) => void
}) => {
  const [activeTab, setActiveTab] = useState<'contacts' | 'services' | 'products'>('contacts');
  const [editingId, setEditingId] = useState<any | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newData, setNewData] = useState<any>({});
  const [copyId, setCopyId] = useState<any | null>(null);

  const handleCopy = (id: any, text: string) => {
    navigator.clipboard.writeText(text);
    setCopyId(id);
    setTimeout(() => setCopyId(null), 2000);
  };

  const startEdit = (item: any) => {
    setEditingId(item.id);
    setEditData({ ...item });
  };

  const handleSave = () => {
    if (editingId !== null) {
      if (activeTab === 'contacts') onUpdateContact(editingId, editData);
      else if (activeTab === 'services') onUpdateService(editingId, editData);
      else if (activeTab === 'products') onUpdateProduct(editingId, editData);
      setEditingId(null);
    }
  };

  const handleCreate = () => {
    if (activeTab === 'services') onCreateService(newData);
    else if (activeTab === 'products') onCreateProduct(newData);
    setIsAdding(false);
    setNewData({});
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-28 pb-32 px-6 max-w-screen-xl mx-auto"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h2 className="font-headline text-4xl md:text-5xl italic text-primary">Painel Administrativo</h2>
          <p className="text-on-surface-variant mt-2">Gestão centralizada do Ateliê.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-md border border-outline-variant/10">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="pr-4">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase">Status</p>
            <p className="text-sm font-bold text-primary">Acesso Total</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {[
          { id: 'contacts', label: 'Contatos', icon: <Users className="w-4 h-4" /> },
          { id: 'services', label: 'Serviços', icon: <LayoutGrid className="w-4 h-4" /> },
          { id: 'products', label: 'Produtos', icon: <ShoppingBag className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              setEditingId(null);
              setIsAdding(false);
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-primary text-white shadow-lg' 
                : 'bg-white text-on-surface-variant hover:bg-surface-container border border-outline-variant/10'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-2xl border border-outline-variant/10 overflow-hidden">
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
          <h3 className="font-headline text-xl font-bold capitalize">
            {activeTab === 'contacts' ? 'Lista de Clientes' : activeTab === 'services' ? 'Catálogo de Serviços' : 'Inventário de Produtos'}
          </h3>
          {activeTab !== 'contacts' && (
            <button 
              onClick={() => setIsAdding(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-all"
            >
              <Plus className="w-4 h-4" /> Novo {activeTab === 'services' ? 'Serviço' : 'Produto'}
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                {activeTab === 'contacts' ? (
                  <>
                    <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Cliente</th>
                    <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Contato</th>
                    <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Endereço / Último Atendimento</th>
                  </>
                ) : activeTab === 'services' ? (
                  <>
                    <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Serviço</th>
                    <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Duração</th>
                    <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Preço</th>
                  </>
                ) : (
                  <>
                    <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Produto</th>
                    <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Preço</th>
                    <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Estoque</th>
                  </>
                )}
                <th className="p-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {/* Add New Row */}
              {isAdding && (
                <tr className="bg-primary/5">
                  <td className="p-6">
                    <input 
                      placeholder="Nome"
                      value={newData.name || newData.title || ''}
                      onChange={(e) => setNewData({ ...newData, [activeTab === 'services' ? 'title' : 'name']: e.target.value })}
                      className="w-full px-3 py-2 bg-white rounded border border-primary/20 focus:ring-1 focus:ring-primary text-sm"
                    />
                  </td>
                  <td className="p-6">
                    <input 
                      placeholder={activeTab === 'services' ? 'Minutos' : 'Preço'}
                      type="number"
                      value={activeTab === 'services' ? (newData.duration_minutes || '') : (newData.price || '')}
                      onChange={(e) => setNewData({ ...newData, [activeTab === 'services' ? 'duration_minutes' : 'price']: e.target.value })}
                      className="w-full px-3 py-2 bg-white rounded border border-primary/20 focus:ring-1 focus:ring-primary text-sm"
                    />
                  </td>
                  <td className="p-6">
                    <input 
                      placeholder={activeTab === 'services' ? 'Preço' : 'Quantidade'}
                      type="number"
                      value={activeTab === 'services' ? (newData.price || '') : (newData.stock_quantity || '')}
                      onChange={(e) => setNewData({ ...newData, [activeTab === 'services' ? 'price' : 'stock_quantity']: e.target.value })}
                      className="w-full px-3 py-2 bg-white rounded border border-primary/20 focus:ring-1 focus:ring-primary text-sm"
                    />
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={handleCreate} className="p-2 text-primary hover:bg-primary/10 rounded-lg"><Check className="w-5 h-5" /></button>
                      <button onClick={() => setIsAdding(false)} className="p-2 text-error hover:bg-error/10 rounded-lg"><Trash2 className="w-5 h-5" /></button>
                    </div>
                  </td>
                </tr>
              )}

              {/* List Rows */}
              {(activeTab === 'contacts' ? allContacts : activeTab === 'services' ? allServices : allProducts).map((item) => (
                <tr key={item.id} className="hover:bg-surface-container-low/50 transition-colors">
                  {activeTab === 'contacts' ? (
                    <>
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                            {item.name.charAt(0)}
                          </div>
                          {editingId === item.id ? (
                            <input 
                              value={editData.name}
                              onChange={(e) => setEditData({...editData, name: e.target.value})}
                              className="px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary"
                            />
                          ) : (
                            <span className="font-bold text-on-surface">{item.name}</span>
                          )}
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="space-y-1">
                          {editingId === item.id ? (
                            <>
                              <input 
                                value={editData.email}
                                onChange={(e) => setEditData({...editData, email: e.target.value})}
                                className="block px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm mb-1"
                              />
                              <input 
                                value={editData.phone}
                                onChange={(e) => setEditData({...editData, phone: e.target.value})}
                                className="block px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm"
                              />
                            </>
                          ) : (
                            <>
                              <p className="text-sm text-on-surface-variant">{item.email}</p>
                              <div className="flex items-center gap-2">
                                <p className="text-xs font-medium text-on-surface-variant/70">{item.phone}</p>
                                <a 
                                  href={formatWhatsAppLink(item.phone)} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-[#25D366] hover:opacity-80 transition-opacity"
                                >
                                  <WhatsAppIcon className="w-4 h-4" />
                                </a>
                              </div>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="p-6">
                        {editingId === item.id ? (
                          <div className="space-y-2">
                            <input 
                              value={editData.address}
                              onChange={(e) => setEditData({...editData, address: e.target.value})}
                              className="w-full px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm"
                            />
                            <input 
                              type="date"
                              value={editData.lastService}
                              onChange={(e) => setEditData({...editData, lastService: e.target.value})}
                              className="w-full px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm"
                            />
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-on-surface-variant">{item.address}</span>
                              <button onClick={() => handleCopy(item.id, item.address)} className="text-on-surface-variant/40 hover:text-primary">
                                {copyId === item.id ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                              </button>
                            </div>
                            <p className="text-[10px] font-bold text-primary uppercase">Último: {item.lastService || '---'}</p>
                          </div>
                        )}
                      </td>
                    </>
                  ) : activeTab === 'services' ? (
                    <>
                      <td className="p-6">
                        {editingId === item.id ? (
                          <input 
                            value={editData.title}
                            onChange={(e) => setEditData({...editData, title: e.target.value})}
                            className="w-full px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm"
                          />
                        ) : (
                          <span className="font-bold text-on-surface">{item.title}</span>
                        )}
                      </td>
                      <td className="p-6">
                        {editingId === item.id ? (
                          <input 
                            type="number"
                            value={editData.duration_minutes}
                            onChange={(e) => setEditData({...editData, duration_minutes: e.target.value})}
                            className="w-24 px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm"
                          />
                        ) : (
                          <span className="text-sm text-on-surface-variant">{item.duration_minutes} min</span>
                        )}
                      </td>
                      <td className="p-6">
                        {editingId === item.id ? (
                          <input 
                            type="number"
                            value={editData.price}
                            onChange={(e) => setEditData({...editData, price: e.target.value})}
                            className="w-24 px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm"
                          />
                        ) : (
                          <span className="font-bold text-primary">€{item.price}</span>
                        )}
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="p-6">
                        {editingId === item.id ? (
                          <input 
                            value={editData.name}
                            onChange={(e) => setEditData({...editData, name: e.target.value})}
                            className="w-full px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm"
                          />
                        ) : (
                          <span className="font-bold text-on-surface">{item.name}</span>
                        )}
                      </td>
                      <td className="p-6">
                        {editingId === item.id ? (
                          <input 
                            type="number"
                            value={editData.price}
                            onChange={(e) => setEditData({...editData, price: e.target.value})}
                            className="w-24 px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm"
                          />
                        ) : (
                          <span className="font-bold text-primary">€{item.price}</span>
                        )}
                      </td>
                      <td className="p-6">
                        {editingId === item.id ? (
                          <input 
                            type="number"
                            value={editData.stock_quantity}
                            onChange={(e) => setEditData({...editData, stock_quantity: e.target.value})}
                            className="w-24 px-3 py-1 bg-surface-container-low rounded border focus:ring-1 focus:ring-primary text-sm"
                          />
                        ) : (
                          <span className={`text-sm font-bold ${item.stock_quantity < 5 ? 'text-error' : 'text-on-surface-variant'}`}>
                            {item.stock_quantity} un
                          </span>
                        )}
                      </td>
                    </>
                  )}
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      {editingId === item.id ? (
                        <button onClick={handleSave} className="p-2 text-primary hover:bg-primary/10 rounded-lg"><Check className="w-5 h-5" /></button>
                      ) : (
                        <button onClick={() => startEdit(item)} className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg"><Edit2 className="w-5 h-5" /></button>
                      )}
                      <button 
                        onClick={() => {
                          if (activeTab === 'contacts') onDeleteContact(item.id);
                          else if (activeTab === 'services') onDeleteService(item.id);
                          else if (activeTab === 'products') onDeleteProduct(item.id);
                        }} 
                        className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

const ServiceSelectionScreen = ({ onNext, services }: { onNext: () => void, services: any[] }) => {
  const [selectedService, setSelectedService] = useState(0);
  const [selectedArtisan, setSelectedArtisan] = useState(0);

  const artisans = [
    { name: 'Elena Rossi', role: 'Nível Superior', specialist: 'Extensões Esculpidas', rating: '4.9 (240)', img: 'https://picsum.photos/seed/elena/200/300' },
    { name: 'Julian Chen', role: '', specialist: 'Arte Editorial', rating: '4.8 (185)', img: 'https://picsum.photos/seed/julian/200/300' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-28 pb-32 px-6 max-w-screen-xl mx-auto"
    >
      <section className="mb-16">
        <span className="text-xs uppercase tracking-[0.3em] text-on-surface-variant mb-4 block">Excelência Personalizada</span>
        <h2 className="font-headline text-5xl md:text-6xl italic text-primary leading-tight">Crie o seu <br/>Look de Assinatura</h2>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-12">
          <div>
            <h3 className="font-headline text-2xl text-on-surface mb-8 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-primary"></span>
              Selecionar Serviços
            </h3>
            <div className="space-y-6">
              {services.length === 0 ? (
                <div className="p-12 text-center bg-surface-container-low rounded-3xl border border-dashed border-outline-variant">
                  <p className="text-on-surface-variant">Nenhum serviço disponível no momento.</p>
                </div>
              ) : services.map((s, i) => (
                <div 
                  key={s.id || i} 
                  onClick={() => setSelectedService(i)}
                  className={`group relative p-8 rounded-xl transition-all duration-400 cursor-pointer ${
                    selectedService === i ? 'bg-surface-container-high' : 'bg-surface-container-low hover:bg-surface-container'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-headline text-xl font-bold">{s.title}</h4>
                        {s.popular && <span className="bg-tertiary-fixed text-[#301314] text-[10px] px-2 py-0.5 rounded-full font-bold tracking-widest uppercase">Popular</span>}
                      </div>
                      <p className="text-on-surface-variant text-sm leading-relaxed mb-4 max-w-md">{s.description || s.desc}</p>
                      <div className="flex items-center gap-6 text-xs font-semibold tracking-wider text-on-surface-variant uppercase">
                        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {s.duration_minutes || s.time} MIN</span>
                        <span className="flex items-center gap-1.5"><CreditCard className="w-4 h-4" /> A PARTIR DE €{s.price}</span>
                      </div>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedService === i ? 'border-primary bg-primary text-white' : 'border-outline-variant group-hover:border-primary'
                    }`}>
                      {selectedService === i && <Check className="w-4 h-4" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-8">
            <h3 className="font-headline text-2xl text-on-surface mb-8 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-primary"></span>
              Escolher Artista
            </h3>
            <div className="grid grid-cols-1 gap-6">
              {artisans.map((a, i) => (
                <div 
                  key={i}
                  onClick={() => setSelectedArtisan(i)}
                  className={`p-6 rounded-xl flex gap-6 items-center border transition-all cursor-pointer ${
                    selectedArtisan === i 
                      ? 'bg-white shadow-xl border-outline-variant/10' 
                      : 'bg-surface border-outline-variant/30 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="relative">
                    <div className="w-20 h-28 rounded-lg overflow-hidden relative">
                      <Image src={a.img} alt={a.name} fill className="object-cover" referrerPolicy="no-referrer" />
                    </div>
                    {a.role && (
                      <div className="absolute -bottom-2 -right-2 bg-primary-container text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
                        <Star className="w-4 h-4 fill-current" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h5 className="font-headline font-bold text-lg">{a.name}</h5>
                      {a.role && <span className="text-xs font-bold text-primary italic">{a.role}</span>}
                    </div>
                    <p className="text-xs text-on-surface-variant uppercase tracking-widest mb-3">Especialista: {a.specialist}</p>
                    <div className="flex items-center gap-4">
                      <div className="text-[10px] font-bold text-on-surface-variant flex items-center gap-1 uppercase">
                        <BadgeCheck className="w-3 h-3" /> {a.rating}
                      </div>
                      <button className="text-[10px] font-bold text-primary uppercase border-b border-primary/30 pb-0.5 tracking-wider">Ver Portfólio</button>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedArtisan === i ? 'border-primary bg-primary text-white' : 'border-outline-variant'
                  }`}>
                    {selectedArtisan === i && <Check className="w-4 h-4" />}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-surface-container-high rounded-2xl relative overflow-hidden">
              <h4 className="font-headline italic text-xl mb-6">Detalhes da Reserva</h4>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">{services[selectedService].title}</span>
                  <span className="font-bold">{services[selectedService].price}.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Duração</span>
                  <span className="font-bold">{services[selectedService].time}</span>
                </div>
                <div className="flex justify-between text-sm pt-4 border-t border-outline-variant/30">
                  <span className="font-bold">Total Estimado</span>
                  <span className="text-primary font-bold text-lg">{services[selectedService].price}.00</span>
                </div>
              </div>
              <button 
                onClick={onNext}
                className="w-full py-4 rounded-lg bg-gradient-to-r from-primary to-primary-container text-white font-bold tracking-widest uppercase text-xs shadow-lg transition-transform active:scale-95"
              >
                Continuar para a Agenda
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const SchedulingScreen = ({ onNext }: { onNext: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-28 pb-32 px-6 max-w-screen-xl mx-auto"
    >
      <section className="mb-16">
        <h2 className="font-headline italic text-4xl md:text-5xl text-primary tracking-wide mb-4">Reservas</h2>
        <p className="text-on-surface-variant text-lg max-w-md">Selecione a sua janela de arte preferida. Cada agendamento é uma experiência curada adaptada ao seu ritmo.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-12">
          <div className="bg-surface-container-low p-8 rounded-xl flex items-center gap-6">
            <div className="relative">
              <div className="w-20 h-24 rounded-lg overflow-hidden relative">
                <Image src="https://picsum.photos/seed/elena-v/200/300" alt="Elena Vancamp" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-primary w-6 h-6 rounded-full flex items-center justify-center border-2 border-surface">
                <BadgeCheck className="w-4 h-4 text-white fill-current" />
              </div>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-primary mb-1 block">Mestre Artista</span>
              <h3 className="font-headline text-2xl text-on-surface">Elena Vancamp</h3>
              <p className="text-on-surface-variant text-sm mt-1">Especialista em Editorial Minimalista e Extensões Esculpidas</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-10">
              <h4 className="font-headline text-xl text-on-surface">October 2024</h4>
              <div className="flex gap-4">
                <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 text-center mb-6">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <span key={d} className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-4">
              {[29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((day, i) => (
                <div 
                  key={i} 
                  className={`h-12 flex items-center justify-center text-sm rounded-lg transition-colors cursor-pointer ${
                    day === 12 ? 'bg-primary text-white font-bold scale-105 shadow-md' : 
                    day < 1 ? 'text-gray-300' : 'text-on-surface hover:bg-surface-container'
                  } relative`}
                >
                  {day > 0 ? day : day + 31}
                  {day === 8 && <span className="absolute bottom-2 w-1 h-1 bg-[#7d5454] rounded-full"></span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <div className="bg-surface-container p-8 rounded-xl h-full">
            <div className="mb-10">
              <h4 className="font-headline text-xl text-on-surface mb-2">Horários Disponíveis</h4>
              <p className="text-on-surface-variant text-sm">Sábado, 12 de Outubro</p>
            </div>
            <div className="space-y-4 mb-12">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-4 block">Manhã</span>
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-4 text-sm font-medium border border-outline-variant rounded-lg hover:border-primary transition-colors">09:00 AM</button>
                  <button className="py-4 text-sm font-medium border border-outline-variant rounded-lg hover:border-primary transition-colors">10:30 AM</button>
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-4 mt-8 block">Tarde</span>
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-4 text-sm font-medium bg-tertiary-fixed text-[#301314] border border-transparent rounded-lg ring-2 ring-primary">01:00 PM</button>
                  <button className="py-4 text-sm font-medium border border-outline-variant rounded-lg hover:border-primary transition-colors">02:30 PM</button>
                  <button className="py-4 text-sm font-medium border border-outline-variant rounded-lg opacity-40 cursor-not-allowed">04:00 PM</button>
                  <button className="py-4 text-sm font-medium border border-outline-variant rounded-lg hover:border-primary transition-colors">05:30 PM</button>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg mb-8 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Serviço</p>
                  <p className="font-headline text-lg">Escultura de Assinatura</p>
                </div>
                <p className="font-bold text-primary">$120</p>
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                <Clock className="w-4 h-4" />
                <span>90 Minutos</span>
              </div>
            </div>
            <button 
              onClick={onNext}
              className="w-full py-5 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-lg shadow-lg hover:opacity-90 transition-all"
            >
              Confirmar Agendamento
            </button>
            <p className="text-center text-[10px] text-on-surface-variant mt-6 uppercase tracking-[0.15em]">Cancelamento gratuito até 24h antes</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const CheckoutScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-32 pb-40 px-6 max-w-4xl mx-auto"
    >
      <section className="mb-12">
        <h1 className="font-headline italic text-4xl lg:text-5xl text-on-surface mb-2 tracking-wide">Toque Final</h1>
        <p className="text-on-surface-variant tracking-wider uppercase text-[10px] font-semibold">Reveja os detalhes do seu agendamento</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-12">
          <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-fixed/30 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <div className="flex items-start justify-between mb-8">
              <div>
                <h2 className="font-headline text-2xl text-on-surface mb-1">Extensões de Gel Esculpidas</h2>
                <p className="text-on-surface-variant text-sm">90 Minutos • Nível Mestre</p>
              </div>
              <span className="font-headline text-xl text-primary">$120.00</span>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Data e Hora</p>
                  <p className="text-on-surface font-medium">24 de Outubro de 2023 às 10:30 AM</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center overflow-hidden shadow-sm relative">
                  <Image src="https://picsum.photos/seed/artist-elena/100/100" alt="Elena" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Artista</p>
                  <p className="text-on-surface font-medium">Elena Rodriguez</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-headline text-xl text-on-surface">Método de Pagamento</h3>
            <div className="grid grid-cols-1 gap-4">
              <label className="relative flex items-center p-6 bg-surface-container rounded-xl cursor-pointer hover:bg-surface-container-high transition-colors group">
                <input type="radio" name="payment" className="hidden peer" defaultChecked />
                <div className="w-6 h-6 rounded-full border-2 border-outline-variant peer-checked:border-primary peer-checked:bg-primary transition-all flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div className="ml-4 flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <CreditCard className="text-primary w-5 h-5" />
                    <span className="font-semibold text-on-surface">Cartão de Crédito</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-5 bg-on-surface/5 rounded flex items-center justify-center">
                      <div className="w-4 h-4 bg-[#EB001B] rounded-full mix-blend-multiply opacity-80"></div>
                      <div className="w-4 h-4 bg-[#F79E1B] rounded-full -ml-2 mix-blend-multiply opacity-80"></div>
                    </div>
                  </div>
                </div>
              </label>
              <label className="relative flex items-center p-6 bg-surface-container rounded-xl cursor-pointer hover:bg-surface-container-high transition-colors group">
                <input type="radio" name="payment" className="hidden peer" />
                <div className="w-6 h-6 rounded-full border-2 border-outline-variant peer-checked:border-primary peer-checked:bg-primary transition-all flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div className="ml-4 flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <QrCode className="text-primary w-5 h-5" />
                    <span className="font-semibold text-on-surface">Transferência Instantânea PIX</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#7d5454] uppercase tracking-tighter bg-tertiary-fixed px-2 py-1 rounded">Mais Rápido</span>
                </div>
              </label>
            </div>

            <div className="bg-white p-6 rounded-xl space-y-4 shadow-md">
              <input className="w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-colors placeholder:text-on-surface-variant/50" placeholder="Nome no Cartão" type="text"/>
              <input className="w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-colors placeholder:text-on-surface-variant/50" placeholder="Número do Cartão" type="text"/>
              <div className="grid grid-cols-2 gap-6">
                <input className="w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-colors placeholder:text-on-surface-variant/50" placeholder="MM/AA" type="text"/>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-colors placeholder:text-on-surface-variant/50" placeholder="CVV" type="text"/>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-32 space-y-8">
            <div className="bg-surface-container-high p-8 rounded-xl">
              <h3 className="font-headline text-xl mb-6">Resumo</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>$120.00</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Taxa de Reserva</span>
                  <span>$5.00</span>
                </div>
                <div className="pt-4 border-t border-outline-variant/30 flex justify-between text-on-surface font-bold text-lg">
                  <span>Total</span>
                  <span>$125.00</span>
                </div>
              </div>
              <button className="w-full py-4 rounded-lg bg-gradient-to-r from-primary to-primary-container text-white font-bold tracking-widest uppercase text-xs shadow-lg hover:opacity-90 transition-all active:scale-95">
                Confirmar Agendamento
              </button>
              <p className="text-center mt-6 text-[10px] text-on-surface-variant uppercase tracking-widest px-4">
                Ao clicar, concorda com a nossa política de cancelamento de 24 horas.
              </p>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden group shadow-lg">
              <Image src="https://picsum.photos/seed/nails-final/600/400" alt="Nail Art" fill className="object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-headline italic text-lg leading-tight">&ldquo;A masterpiece on every fingertip.&rdquo;</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const HomeScreen = ({ onBook }: { onBook: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-32 px-6 max-w-screen-xl mx-auto"
    >
      <section className="relative h-[60vh] rounded-[3rem] overflow-hidden mb-16 group">
        <Image 
          src="https://picsum.photos/seed/nails-hero/1200/800" 
          alt="Nail Art Hero" 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent flex flex-col justify-center px-12 md:px-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 uppercase tracking-[0.4em] text-xs font-bold mb-4"
          >
            A Arte nas Suas Mãos
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-headline text-5xl md:text-7xl text-white italic leading-tight mb-8"
          >
            Onde a Elegância <br/>Encontra a Perfeição
          </motion.h2>
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onClick={onBook}
            className="w-fit px-10 py-4 bg-white text-primary font-bold rounded-full shadow-2xl hover:bg-primary hover:text-white transition-all active:scale-95 flex items-center gap-3"
          >
            Reservar Agora <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <Paintbrush className="w-8 h-8" />, title: 'Design Exclusivo', desc: 'Cada unha é uma tela em branco para a nossa criatividade editorial.' },
          { icon: <Droplets className="w-8 h-8" />, title: 'Cuidado Premium', desc: 'Produtos de alta gama que respeitam a saúde natural das suas unhas.' },
          { icon: <Sparkles className="w-8 h-8" />, title: 'Experiência Luxo', desc: 'Um ambiente sereno desenhado para o seu relaxamento total.' },
        ].map((feature, i) => (
          <div key={i} className="bg-white p-10 rounded-3xl shadow-xl border border-outline-variant/10 hover:shadow-2xl transition-all group">
            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              {feature.icon}
            </div>
            <h3 className="font-headline text-2xl font-bold mb-4">{feature.title}</h3>
            <p className="text-on-surface-variant leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>

      <section className="mt-24 bg-surface-container-high rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <h2 className="font-headline text-4xl md:text-5xl italic text-primary">Tendências da Estação</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Descubra as cores e texturas que estão a definir o luxo contemporâneo. Do cromo minimalista à arte editorial pintada à mão.
          </p>
          <button onClick={onBook} className="text-primary font-bold border-b-2 border-primary/20 pb-1 hover:border-primary transition-all">
            Ver Catálogo de Serviços
          </button>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative shadow-lg">
              <Image src="https://picsum.photos/seed/nails-1/400/600" alt="Trend 1" fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden relative shadow-lg">
              <Image src="https://picsum.photos/seed/nails-2/400/400" alt="Trend 2" fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
          <div className="pt-8 space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden relative shadow-lg">
              <Image src="https://picsum.photos/seed/nails-3/400/400" alt="Trend 3" fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative shadow-lg">
              <Image src="https://picsum.photos/seed/nails-4/400/600" alt="Trend 4" fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// --- Main Page ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [userRole, setUserRole] = useState<'user' | 'admin'>('user');
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState('home');
  const [contacts, setContacts] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [currentUserContact, setCurrentUserContact] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!isSupabaseConfigured) return;

      // Fetch Contacts
      const { data: contactsData } = await supabase
        .from('contacts')
        .select('*')
        .order('name');
      if (contactsData) setContacts(contactsData);

      // Fetch Services
      const { data: servicesData } = await supabase
        .from('services')
        .select('*')
        .order('title');
      if (servicesData) setServices(servicesData);

      // Fetch Products
      const { data: productsData } = await supabase
        .from('products')
        .select('*')
        .order('name');
      if (productsData) setProducts(productsData);
    };

    fetchData();
  }, []);

  const handleLogin = (role: 'user' | 'admin', user?: any) => {
    setIsLoggedIn(true);
    setUserRole(role);
    if (user) setCurrentUserContact(user);
    setActiveTab('home');
    setCurrentScreen('home');
  };

  const handleRegister = (data: any) => {
    setContacts(prev => [...prev, data]);
    setCurrentUserContact(data);
    setIsLoggedIn(true);
    setUserRole('user');
    setIsRegistering(false);
    setActiveTab('home');
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsRegistering(false);
    setIsResettingPassword(false);
    setCurrentUserContact(null);
    setActiveTab('home');
    setCurrentScreen('home');
  };

  const handleUpdateUserContact = async (data: any) => {
    const { error } = await supabase
      .from('contacts')
      .update(data)
      .eq('id', data.id);

    if (!error) {
      setCurrentUserContact(data);
      setContacts(prev => prev.map(c => c.id === data.id ? data : c));
    }
  };

  const handleAdminUpdateContact = async (id: any, data: any) => {
    const { error } = await supabase
      .from('contacts')
      .update(data)
      .eq('id', id);

    if (!error) {
      setContacts(prev => prev.map(c => c.id === id ? { ...data, id } : c));
      if (currentUserContact?.id === id) setCurrentUserContact({ ...data, id });
    }
  };

  const handleAdminDeleteContact = async (id: any) => {
    const { error } = await supabase
      .from('contacts')
      .delete()
      .eq('id', id);

    if (!error) {
      setContacts(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleAdminCreateService = async (data: any) => {
    const { data: newService, error } = await supabase
      .from('services')
      .insert([data])
      .select()
      .single();

    if (!error && newService) {
      setServices(prev => [...prev, newService]);
    }
  };

  const handleAdminUpdateService = async (id: any, data: any) => {
    const { error } = await supabase
      .from('services')
      .update(data)
      .eq('id', id);

    if (!error) {
      setServices(prev => prev.map(s => s.id === id ? { ...data, id } : s));
    }
  };

  const handleAdminDeleteService = async (id: any) => {
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', id);

    if (!error) {
      setServices(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleAdminCreateProduct = async (data: any) => {
    const { data: newProduct, error } = await supabase
      .from('products')
      .insert([data])
      .select()
      .single();

    if (!error && newProduct) {
      setProducts(prev => [...prev, newProduct]);
    }
  };

  const handleAdminUpdateProduct = async (id: any, data: any) => {
    const { error } = await supabase
      .from('products')
      .update(data)
      .eq('id', id);

    if (!error) {
      setProducts(prev => prev.map(p => p.id === id ? { ...data, id } : p));
    }
  };

  const handleAdminDeleteProduct = async (id: any) => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (!error) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleBook = () => {
    setActiveTab('book');
    setCurrentScreen('services');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('home');
    if (tab === 'book') setCurrentScreen('services');
    if (tab === 'schedule') setCurrentScreen('schedule');
    if (tab === 'profile') setCurrentScreen('profile');
    if (tab === 'services' && userRole === 'admin') setCurrentScreen('admin');
  };

  if (!isLoggedIn) {
    if (isRegistering) {
      return <RegisterScreen onRegister={handleRegister} onBack={() => setIsRegistering(false)} />;
    }
    if (isResettingPassword) {
      return <ForgotPasswordScreen onBack={() => setIsResettingPassword(false)} />;
    }
    return (
      <LoginScreen 
        onLogin={handleLogin} 
        onRegisterClick={() => setIsRegistering(true)} 
        onForgotPasswordClick={() => setIsResettingPassword(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f8]">
      <Header 
        title={currentScreen === 'admin' ? "Gestão Ateliê" : "Ateliê Digital"} 
        onBack={currentScreen !== 'home' ? () => setCurrentScreen('home') : undefined} 
        onLogout={handleLogout}
      />
      
      <main className="pb-24">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && (
            <HomeScreen key="home" onBook={handleBook} />
          )}
          {currentScreen === 'services' && (
            <ServiceSelectionScreen 
              key="services" 
              onNext={() => setCurrentScreen('schedule')} 
              services={services}
            />
          )}
          {currentScreen === 'schedule' && (
            <SchedulingScreen key="schedule" onNext={() => setCurrentScreen('checkout')} />
          )}
          {currentScreen === 'checkout' && (
            <CheckoutScreen key="checkout" />
          )}
          {currentScreen === 'profile' && (
            <ProfileScreen 
              key="profile" 
              userContact={currentUserContact} 
              onUpdate={handleUpdateUserContact} 
            />
          )}
          {currentScreen === 'admin' && (
            <AdminScreen 
              key="admin" 
              allContacts={contacts} 
              allServices={services}
              allProducts={products}
              onDeleteContact={handleAdminDeleteContact} 
              onUpdateContact={handleAdminUpdateContact}
              onDeleteService={handleAdminDeleteService}
              onUpdateService={handleAdminUpdateService}
              onCreateService={handleAdminCreateService}
              onDeleteProduct={handleAdminDeleteProduct}
              onUpdateProduct={handleAdminUpdateProduct}
              onCreateProduct={handleAdminCreateProduct}
            />
          )}
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-0 left-0 w-full h-24 bg-white/80 backdrop-blur-2xl flex justify-around items-center px-4 pb-safe z-50 shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-[2rem]">
        {[
          { id: 'home', icon: <Sparkles className="w-6 h-6" />, label: 'Início' },
          { 
            id: 'services', 
            icon: userRole === 'admin' ? <ShieldCheck className="w-6 h-6" /> : <LayoutGrid className="w-6 h-6" />, 
            label: userRole === 'admin' ? 'Admin' : 'Serviços' 
          },
          { id: 'book', icon: <Calendar className="w-6 h-6" />, label: 'Agendar' },
          { id: 'schedule', icon: <ClipboardList className="w-6 h-6" />, label: 'Agenda' },
          { id: 'profile', icon: <User className="w-6 h-6" />, label: 'Perfil' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-400 ${
              activeTab === tab.id 
                ? 'bg-[#ffdad9] text-[#735c00] rounded-xl px-4 py-1.5 scale-105' 
                : 'text-[#504444] opacity-60 hover:text-[#735c00]'
            }`}
          >
            {tab.icon}
            <span className="text-[10px] uppercase tracking-widest font-semibold mt-1">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
