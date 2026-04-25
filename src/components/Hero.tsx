import { motion } from 'framer-motion';
import { ArrowRight, Package } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden overflow-x-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-slate-50 -z-20"></div>
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[var(--color-brand-primary)]/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-red-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-red-50 text-[var(--color-brand-primary)] border border-red-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
            >
              <Package size={16} />
              <span>Serviço rápido e seguro em SP e região</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-800 tracking-tight leading-tight mb-6"
            >
              Agilize as entregas da sua empresa com a <span className="text-[var(--color-brand-primary)]">Coopstar Express</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 max-w-lg mb-10"
            >
              Há mais de 12 anos no mercado, somos especialistas em moto frete e soluções logísticas, funcionando 24 horas todos os dias.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a href="#contato" className="inline-flex items-center justify-center gap-2 bg-[var(--color-brand-primary)] hover:bg-red-800 text-white px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105">
                Solicitar Orçamento
                <ArrowRight size={20} />
              </a>
              <a href="#servicos" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg transition-colors">
                Nossos Serviços
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-brand-primary)] to-red-500 rounded-[2rem] transform rotate-3 scale-105 opacity-20 blur-xl"></div>
            <img 
              src="/hero_delivery_banner.png" 
              alt="Moto Frete Delivery" 
              className="relative w-full h-auto object-cover rounded-[2rem] shadow-2xl border-4 border-white"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
