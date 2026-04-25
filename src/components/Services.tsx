import { motion } from 'framer-motion';
import { Bike, Truck, Route } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 1,
      icon: <Bike size={32} />,
      title: "Moto Frete",
      desc: "Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade, incluindo serviços bancários, cartórios e despachos/retiradas em aeroportos."
    },
    {
      id: 2,
      icon: <Truck size={32} />,
      title: "Delivery & Coletas",
      desc: "Implantação de serviço de delivery com melhor custo-benefício para empresas com grande volume de documentos ou encomendas leves: farmácias, restaurantes, autopeças."
    },
    {
      id: 3,
      icon: <Route size={32} />,
      title: "Viagens (Interior/Litoral)",
      desc: "Realizamos fretamentos especiais e serviços programados fora da capital e grande SP, sempre garantindo a segurança até o destino."
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4"
          >
            Nossos Serviços
          </motion.h2>
          <div className="w-20 h-1.5 bg-[var(--color-brand-primary)] rounded-full mx-auto"></div>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg">
            Soluções completas de transporte criadas para oferecer a máxima agilidade para o seu negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-[var(--color-brand-primary)] transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[var(--color-brand-primary)] group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
