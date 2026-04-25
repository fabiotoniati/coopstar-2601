import { motion } from 'framer-motion';
import { MapPin, Clock, ShieldCheck } from 'lucide-react';

export default function About() {
  const cards = [
    { icon: <Clock size={28} />, title: "Disponibilidade", desc: "Funcionamos 24h por dia, de segunda a segunda, mediante agendamento." },
    { icon: <MapPin size={28} />, title: "Amplo Atendimento", desc: "Atendemos São Paulo, Grande São Paulo e também realizamos serviços fora da capital." },
    { icon: <ShieldCheck size={28} />, title: "Confiança", desc: "Equipe especializada focada em suprir a necessidade e garantir o êxito de sua empresa." }
  ];

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800">Quem Somos</h2>
            <div className="w-20 h-1.5 bg-[var(--color-brand-primary)] rounded-full"></div>
            
            <p className="text-lg text-slate-600 leading-relaxed">
              A Coopstar Express é uma empresa especializada no serviço de entregas e coletas, atuando com destaque no mercado há mais de nove anos. 
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Desempenhamos uma função fundamental: <strong className="text-slate-800">Agilizar os processos da sua empresa.</strong> Seja com entregas de documentos ou pequenos volumes, nosso objetivo é oferecer serviços rápidos, precisos e com o melhor custo-benefício.
            </p>
            
            <div className="pt-4">
              <img 
                src="/about_delivery_team.png" 
                alt="Caixas e Gestão de Delivery" 
                className="w-full h-64 object-cover rounded-2xl shadow-lg border-2 border-slate-100"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-1 gap-6"
          >
            {cards.map((card, idx) => (
              <div key={idx} className="flex gap-4 p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 w-14 h-14 bg-red-100 text-[var(--color-brand-primary)] rounded-xl flex items-center justify-center">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{card.title}</h3>
                  <p className="text-slate-600">{card.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
