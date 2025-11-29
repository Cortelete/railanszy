import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Heart, Star, CheckCircle } from 'lucide-react';
import { WhatsappFormData, DeveloperFormData } from '../types';
import { CLIENT_INFO, DEV_INFO } from '../constants';

// --- Generic Modal Wrapper ---
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const ModalWrapper: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          />
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-gradient-to-b from-cyan-950 to-black border border-white/20 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl pointer-events-auto max-h-[90vh] flex flex-col">
              <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/5">
                <h2 className="text-xl md:text-2xl font-serif text-white font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-300">
                  {title}
                </h2>
                <button onClick={onClose} className="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 overflow-y-auto text-white font-sans scrollbar-hide">
                {children}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Who Am I Modal ---
export const WhoAmIModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Quem é Rainlanszy?">
      <div className="space-y-6 text-center">
         <motion.div 
            initial={{ scale: 0, rotateY: 180 }} 
            animate={{ scale: 1, rotateY: 0 }} 
            transition={{ type: "spring", damping: 20 }}
            className="w-28 h-28 mx-auto rounded-full overflow-hidden border border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.15)] bg-black"
         >
             <img 
               src="/logo.png" 
               alt="Rainlanszy Logo" 
               className="w-full h-full object-cover" 
             />
         </motion.div>
         
         <div className="space-y-4">
            <h3 className="text-2xl font-serif text-cyan-200">Visão & Propósito</h3>
            <p className="leading-relaxed text-gray-300 font-light">
              Tenho 19 anos e uma paixão ardente por transformar ideias em realidade. 
              Meu objetivo é criar conexões genuínas e parcerias duradouras que gerem valor real.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col items-center hover:bg-white/10 transition-colors duration-300">
                    <Star className="text-yellow-400 mb-2 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                    <span className="font-bold tracking-wide">Excelência</span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col items-center hover:bg-white/10 transition-colors duration-300">
                    <Heart className="text-red-400 mb-2 drop-shadow-[0_0_8px_rgba(248,113,113,0.5)]" />
                    <span className="font-bold tracking-wide">Paixão</span>
                </div>
            </div>
            <p className="text-sm italic text-white/50 mt-4 border-t border-white/10 pt-4">
              "Acredito que o sucesso é a soma de pequenos esforços repetidos dia após dia."
            </p>
         </div>
      </div>
    </ModalWrapper>
  );
};

// --- WhatsApp Modal ---
export const WhatsAppModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [form, setForm] = useState<WhatsappFormData>({ name: '', observation: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;

    const message = `Olá Rainlanszy! Meu nome é ${form.name}. ${form.observation ? `Gostaria de falar sobre: ${form.observation}` : 'Gostaria de saber mais sobre parcerias.'}`;
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/55${CLIENT_INFO.whatsapp}?text=${encodedMessage}`;
    
    window.open(url, '_blank');
    onClose();
  };

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Contato WhatsApp">
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-sm text-gray-400 text-center mb-4 font-light">
            Preencha os dados abaixo para que eu possa te atender melhor.
        </p>
        <div className="space-y-1">
          <label className="text-sm font-semibold text-cyan-200 ml-1">Seu Nome</label>
          <input
            type="text"
            required
            className="w-full bg-white/5 border border-white/20 rounded-xl p-3 text-white focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition font-light placeholder:text-white/20"
            placeholder="Como devo te chamar?"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-semibold text-cyan-200 ml-1">Observação (Opcional)</label>
          <textarea
            className="w-full bg-white/5 border border-white/20 rounded-xl p-3 text-white focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition h-24 resize-none font-light placeholder:text-white/20"
            placeholder="Assunto específico..."
            value={form.observation}
            onChange={e => setForm({ ...form, observation: e.target.value })}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-700 to-emerald-700 hover:from-cyan-600 hover:to-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-lg transform active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-white/10"
        >
          <span>Confirmar e Enviar</span>
          <Send size={18} />
        </button>
      </form>
    </ModalWrapper>
  );
};

// --- Email Modal ---
export const EmailModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    // Using a fake form submit for demo, in reality would use FormSubmit.co or similar
    const [emailForm, setEmailForm] = useState({ name: '', message: '' });

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="Enviar Email">
            <form 
                action={`https://formsubmit.co/${CLIENT_INFO.email}`} 
                method="POST" 
                target="_blank"
                className="space-y-5"
            >
                <div className="space-y-1">
                    <label className="text-sm font-semibold text-cyan-200 ml-1">Seu Nome</label>
                    <input type="text" name="name" required className="w-full bg-white/5 border border-white/20 rounded-xl p-3 text-white outline-none focus:border-cyan-500 font-light placeholder:text-white/20 transition" placeholder="Seu nome" />
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-semibold text-cyan-200 ml-1">Mensagem</label>
                    <textarea name="message" required className="w-full bg-white/5 border border-white/20 rounded-xl p-3 text-white outline-none focus:border-cyan-500 h-32 font-light placeholder:text-white/20 transition resize-none" placeholder="Escreva sua mensagem..."></textarea>
                </div>
                <button type="submit" className="w-full bg-white text-cyan-950 font-bold py-3 rounded-xl hover:bg-cyan-50 transition-colors shadow-lg active:scale-[0.98]">
                    Enviar Email
                </button>
            </form>
        </ModalWrapper>
    );
};

// --- Developer Modal ---
export const DeveloperModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const [name, setName] = useState('');

    const handleContactDev = () => {
        if (!name) return;
        const msg = `${DEV_INFO.whatsappMessage} ${name}`;
        const url = `https://wa.me/${DEV_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
        window.open(url, '_blank');
        onClose();
    };

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="Créditos do Desenvolvedor">
            <div className="text-center space-y-6">
                <div className="bg-gradient-to-tr from-purple-600 to-blue-600 p-0.5 rounded-full inline-block shadow-[0_0_20px_rgba(147,51,234,0.3)]">
                    <div className="bg-black p-4 rounded-full">
                        <span className="text-3xl">✨</span>
                    </div>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                        InteligenciArte.IA
                    </h3>
                    <p className="text-sm text-gray-400 mt-2 font-light">
                        Transformamos ideias em experiências digitais de luxo.
                    </p>
                </div>
                
                <a 
                    href={`https://instagram.com/${DEV_INFO.instagram.replace('@', '')}`} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-cyan-400 hover:text-cyan-300 underline text-sm mb-4 transition-colors"
                >
                    {DEV_INFO.instagram}
                </a>

                <div className="bg-white/5 p-5 rounded-2xl text-left space-y-4 border border-white/10">
                    <p className="text-white text-sm font-semibold ml-1">Quer um site assim?</p>
                    <input 
                        type="text" 
                        placeholder="Seu nome" 
                        className="w-full bg-black/50 border border-white/20 rounded-xl p-3 text-white text-sm focus:border-purple-500 outline-none transition placeholder:text-white/20"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <button 
                        onClick={handleContactDev}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 rounded-xl text-sm transition shadow-lg flex items-center justify-center gap-2 transform active:scale-[0.98]"
                    >
                        <CheckCircle size={16} />
                        Fale Comigo! 🚀
                    </button>
                </div>
            </div>
        </ModalWrapper>
    );
};