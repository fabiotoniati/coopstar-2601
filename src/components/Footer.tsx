export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
        <div>
          <img 
            src="/logotipo.png" 
            alt="Coopstar Express" 
            className="h-10 mx-auto md:mx-0 mb-4 brightness-200 grayscale opacity-80"
          />
          <p className="text-sm text-slate-400">
            &copy; {currentYear} Coopstar Express. Todos os direitos reservados.
          </p>
        </div>
        
        <div className="flex gap-6">
          <a href="#sobre" className="hover:text-white transition-colors">Sobre</a>
          <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
          <a href="#contato" className="hover:text-white transition-colors">Contato</a>
        </div>
      </div>
    </footer>
  );
}
