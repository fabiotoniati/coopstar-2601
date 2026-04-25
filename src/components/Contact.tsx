import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: <Phone className="text-[var(--color-brand-primary)]" size={24} />,
      title: "Telefones",
      desc: "(11) 5052-3563 / (11) 5051-4442",
      link: "tel:+551150523563"
    },
    {
      icon: <Mail className="text-[var(--color-brand-primary)]" size={24} />,
      title: "E-mail",
      desc: "coopstar_express@hotmail.com",
      link: "mailto:coopstar_express@hotmail.com"
    },
    {
      icon: <MapPin className="text-[var(--color-brand-primary)]" size={24} />,
      title: "Localização",
      desc: "Av. Jurucê, 898 - Moema, São Paulo - SP",
      link: "#"
    },
    {
      icon: <Clock className="text-[var(--color-brand-primary)]" size={24} />,
      title: "Horário de Atendimento",
      desc: "24h (Todos os dias) - Sob agendamento",
      link: "#"
    }
  ];

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4">Contato / Localização</h2>
            <div className="w-20 h-1.5 bg-[var(--color-brand-primary)] rounded-full mb-8"></div>
            
            <p className="text-lg text-slate-600 mb-10">
              Estamos prontos para atender a sua empresa com agilidade e compromisso. Fale conosco através de um de nossos canais abaixo.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, idx) => (
                <a 
                  key={idx} 
                  href={info.link} 
                  className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100 hover:border-red-100 hover:bg-slate-50 transition-colors"
                >
                  <div className="mt-1">{info.icon}</div>
                  <div>
                    <h4 className="font-bold text-slate-800">{info.title}</h4>
                    <p className="text-slate-600 text-sm mt-1">{info.desc}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-10">
              <a 
                href="https://wa.me/551150523563"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors"
              >
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-lg h-[400px] lg:h-auto border border-slate-200"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.3268875505963!2d-46.6669!3d-23.6062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDM2JzIyLjMiUyA0NsKwNDAnMDAuOCJX!5e0!3m2!1spt-BR!2sbr!4v1630000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '400px' }} 
              allowFullScreen={false} 
              loading="lazy"
              title="Mapa Coopstar Express"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
