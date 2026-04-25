import { motion } from 'framer-motion';
import { PhoneCall, Map, CheckCircle2 } from 'lucide-react';

export default function WorkProcess() {
  const steps = [
    {
      icon: <PhoneCall size={32} />,
      title: "1. Solicite o Serviço",
      desc: "Entre em contato via telefone ou WhatsApp. Nossa equipe prontamente enviará um profissional até você."
    },
    {
      icon: <Map size={32} />,
      title: "2. Coleta Responsável",
      desc: "O motoboy realiza a coleta no horário agendado com toda a documentação ou encomenda em segurança."
    },
    {
      icon: <CheckCircle2 size={32} />,
      title: "3. Entrega Garantida",
      desc: "Sua encomenda é entregue ao destinatário final de forma ágil, com confirmação imediata."
    }
  ];

  return (
    <section id="processo" className="py-20 bg-[var(--color-brand-primary)] text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold mb-4"
          >
            Como Funciona
          </motion.h2>
          <div className="w-20 h-1.5 bg-red-500 rounded-full mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-0.5 bg-red-500/30 z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center px-4"
            >
              <div className="w-24 h-24 bg-white text-[var(--color-brand-primary)] rounded-full flex items-center justify-center shadow-lg mb-6 border-4 border-red-100">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-red-100 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
