import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Instagram, 
  MapPin, 
  Phone, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  Clock, 
  Heart,
  ArrowRight,
  MessageCircle
} from 'lucide-react';
import { PRODUCTS, INSTAGRAM_POSTS } from './constants';
import { Product } from './types';

// Mascot Component
const Mascot: React.FC<{ className?: string, speech?: string }> = ({ className = "", speech = "" }) => (
  <div className={`relative flex flex-col items-center ${className}`}>
    <div className="relative w-32 h-32 md:w-48 md:h-48 bg-white rounded-full border-4 border-wine shadow-xl overflow-hidden flex items-center justify-center">
      <img 
        src="/mascote.png" 
        alt="Mascote Zacaria" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fallback to DiceBear if mascote.png is not found
          e.currentTarget.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=Zacaria&mouth=smile&top=shortHair&hairColor=black&facialHair=mustacheMagnum&facialHairColor=black&clothes=shirthemp&clothColor=white";
        }}
      />
    </div>
    {speech && (
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-2xl shadow-lg border border-wine/20 whitespace-nowrap z-20"
      >
        <p className="text-wine font-serif italic text-sm font-bold">{speech}</p>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r border-b border-wine/20 rotate-45"></div>
      </motion.div>
    )}
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Produtos', href: '#store' },
    { name: 'Nossa História', href: '#about' },
    { name: 'Visite-nos', href: '#visit' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-wine shadow-xl py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3">
          <div className={`transition-all duration-300 ${isScrolled ? 'h-12' : 'h-16'}`}>
            <img 
              src="/logo.png" 
              alt="Linguiçaria Zacaria Logo" 
              className="h-full w-auto object-contain brightness-0 invert" 
              referrerPolicy="no-referrer" 
            />
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium uppercase tracking-widest transition-colors ${isScrolled ? 'text-cream/80 hover:text-white' : 'text-white/90 hover:text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#store" className="bg-rustic-gold hover:bg-rustic-gold/90 text-wine-dark px-6 py-2 rounded-full font-bold text-sm transition-transform hover:scale-105">
            Loja Online
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-wine-dark border-t border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-cream/80 text-lg font-serif italic hover:text-white"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#store" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-rustic-gold text-wine-dark text-center py-3 rounded-xl font-bold mt-2"
              >
                Loja Online
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white rounded-2xl overflow-hidden shadow-lg border border-stone-100 group"
  >
    <div className="relative h-64 overflow-hidden">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 right-4 bg-wine text-cream px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
        {product.category}
      </div>
    </div>
    <div className="p-6">
      <h3 className="font-serif text-xl font-bold text-wine-dark mb-2">{product.name}</h3>
      <p className="text-stone-500 text-sm mb-4 line-clamp-2">{product.description}</p>
      <div className="flex items-center justify-between mt-auto">
        <span className="text-2xl font-bold text-wine">{product.price}</span>
        <button className="bg-wine hover:bg-wine-dark text-white p-3 rounded-xl transition-colors shadow-md">
          <ShoppingBag size={20} />
        </button>
      </div>
    </div>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/hero-sausage/1920/1080?blur=2" 
            alt="Background" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-cream"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="mb-8 max-w-[300px] md:max-w-[450px]">
              <img 
                src="/logo.png" 
                alt="Linguiçaria Zacaria Logo" 
                className="w-full h-auto drop-shadow-2xl brightness-0 invert" 
                referrerPolicy="no-referrer" 
                onError={(e) => {
                  // Fallback if logo.png is not yet uploaded
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            
            <Mascot className="mb-8" speech="Seja bem-vindo!" />
            
            <h1 className="font-serif text-5xl md:text-7xl text-white font-bold mb-6 tracking-tight leading-tight drop-shadow-2xl">
              Tradição em Gramado
            </h1>
            <p className="text-cream/90 text-lg md:text-2xl max-w-2xl mx-auto mb-10 font-accent italic leading-relaxed drop-shadow-lg">
              Tradição em embutidos artesanais desde 1971. A verdadeira essência da Serra Gaúcha em sua mesa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#store" className="w-full sm:w-auto bg-rustic-gold hover:bg-rustic-gold/90 text-wine-dark px-10 py-4 rounded-full font-bold text-lg shadow-2xl transition-all hover:scale-105 flex items-center justify-center gap-2">
                <ShoppingBag size={20} />
                Comprar Online
              </a>
              <a href="https://instagram.com/linguicariazacaria8" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full font-bold text-lg shadow-2xl transition-all hover:scale-105 flex items-center justify-center gap-2">
                <Instagram size={20} />
                Nosso Instagram
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Online Store Section */}
      <section id="store" className="py-24 bg-cream rustic-texture">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-rustic-gold mb-4">
                <Star size={20} fill="currentColor" />
                <span className="uppercase tracking-[0.3em] text-sm font-bold">Seleção Especial</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-wine-dark font-bold mb-6">Nossa Loja Online</h2>
              <p className="text-stone-600 text-lg leading-relaxed">
                Leve o sabor de Gramado para sua casa. Nossos produtos são embalados a vácuo para garantir o frescor e a qualidade artesanal.
              </p>
            </div>
            <a href="#" className="text-wine font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Ver todos os produtos <ChevronRight size={20} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-wine-dark text-cream relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 wood-texture pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white/5">
                <img 
                  src="https://picsum.photos/seed/zacarias/800/1000" 
                  alt="Zacarias Elias de Moura" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-rustic-gold rounded-full flex items-center justify-center text-wine-dark text-center p-6 shadow-2xl border-4 border-wine-dark">
                <div>
                  <span className="block text-4xl font-serif font-bold">50+</span>
                  <span className="text-xs uppercase font-bold tracking-widest">Anos de Tradição</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Uma História de Amor pela Gastronomia Colonial
              </h2>
              <div className="space-y-6 text-cream/80 text-lg leading-relaxed font-light">
                <p>
                  Fundada por <span className="text-rustic-gold font-bold">Zacarias Elias de Moura</span>, a Linguiçaria Zacaria nasceu do desejo de preservar as receitas ancestrais trazidas pelos imigrantes europeus para a Serra Gaúcha.
                </p>
                <p>
                  Desde 1971, mantemos o compromisso com a produção em pequena escala, onde cada peça é tratada como única. Nossa produção artesanal utiliza apenas carnes nobres e temperos naturais, sem aditivos químicos desnecessários.
                </p>
                <p>
                  Hoje, a família Zacaria continua o legado, unindo o conhecimento tradicional com as melhores práticas de segurança alimentar, garantindo que cada mordida conte uma história de dedicação e carinho.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div className="flex items-start gap-4">
                  <div className="bg-rustic-gold/20 p-3 rounded-xl text-rustic-gold">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Feito à Mão</h4>
                    <p className="text-sm text-cream/60">Processo 100% artesanal</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-rustic-gold/20 p-3 rounded-xl text-rustic-gold">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Cura Lenta</h4>
                    <p className="text-sm text-cream/60">Tempo ideal de maturação</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section id="visit" className="py-24 bg-cream rustic-texture">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-stone-100 flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 md:p-16">
              <div className="flex items-center gap-2 text-wine mb-6">
                <MapPin size={24} />
                <span className="uppercase tracking-[0.3em] text-sm font-bold">Localização</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-wine-dark font-bold mb-8">Visite Nossa Casa em Gramado</h2>
              <p className="text-stone-600 text-lg mb-10 leading-relaxed">
                Venha degustar nossos produtos em um ambiente acolhedor. Estamos localizados no coração da Serra Gaúcha, prontos para receber você e sua família.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-cream rounded-full flex items-center justify-center text-wine shadow-inner">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-wine-dark">Endereço</h4>
                    <p className="text-stone-500">Rua das Flores, 123 - Centro, Gramado/RS</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-cream rounded-full flex items-center justify-center text-wine shadow-inner">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-wine-dark">Horário de Funcionamento</h4>
                    <p className="text-stone-500">Segunda a Sábado: 09h às 18h<br />Domingos: 10h às 16h</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <Mascot className="scale-75 origin-left" speech="Te espero aqui!" />
              </div>
            </div>
            
            <div className="lg:w-1/2 h-[400px] lg:h-auto bg-stone-200 relative">
              {/* Map Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-stone-400 flex-col gap-4">
                <MapPin size={64} className="opacity-20" />
                <p className="font-serif italic">Mapa de Gramado - RS</p>
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white">
                  <p className="text-xs font-bold text-wine-dark uppercase tracking-widest">Google Maps Placeholder</p>
                </div>
              </div>
              <img 
                src="https://picsum.photos/seed/gramado-map/1000/1000?grayscale" 
                alt="Mapa" 
                className="w-full h-full object-cover opacity-30 mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-24 bg-stone-50 border-y border-stone-200">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col items-center mb-16">
            <div className="w-20 h-20 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 rounded-3xl flex items-center justify-center text-white shadow-xl mb-6 transform -rotate-6">
              <Instagram size={40} />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-wine-dark font-bold mb-4">Siga-nos no Instagram</h2>
            <p className="text-stone-500 text-lg max-w-xl">
              Fique por dentro das novidades, receitas e momentos especiais da nossa linguiçaria.
            </p>
            <a 
              href="https://instagram.com/linguicariazacaria8" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-8 text-wine font-bold text-xl hover:underline"
            >
              @linguicariazacaria8
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16">
            {INSTAGRAM_POSTS.map((post) => (
              <motion.a 
                key={post.id}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg relative group"
              >
                <img 
                  src={post.imageUrl} 
                  alt="Instagram Post" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram size={32} className="text-white" />
                </div>
              </motion.a>
            ))}
          </div>

          <a 
            href="https://instagram.com/linguicariazacaria8" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-wine text-white px-12 py-5 rounded-full font-bold text-lg shadow-xl hover:bg-wine-dark transition-all hover:scale-105"
          >
            Seguir Linguiçaria Zacaria
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-cream rustic-texture">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl text-wine-dark font-bold mb-8">Fale Conosco</h2>
              <p className="text-stone-600 text-lg mb-12 leading-relaxed">
                Dúvidas sobre pedidos, parcerias ou apenas quer dizer um oi? Estamos à disposição para atender você.
              </p>
              
              <div className="space-y-6 mb-12">
                <a href="https://wa.me/5554999999999" className="flex items-center gap-6 p-6 bg-white rounded-2xl shadow-md border border-stone-100 hover:shadow-lg transition-shadow group">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <MessageCircle size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-wine-dark">WhatsApp</h4>
                    <p className="text-stone-500">(54) 99999-9999</p>
                  </div>
                </a>
                <a href="mailto:contato@zacaria.com.br" className="flex items-center gap-6 p-6 bg-white rounded-2xl shadow-md border border-stone-100 hover:shadow-lg transition-shadow group">
                  <div className="w-14 h-14 bg-wine/10 text-wine rounded-full flex items-center justify-center group-hover:bg-wine group-hover:text-white transition-colors">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-wine-dark">E-mail</h4>
                    <p className="text-stone-500">contato@zacaria.com.br</p>
                  </div>
                </a>
              </div>
              
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-wine text-white rounded-full flex items-center justify-center hover:bg-wine-dark transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-wine text-white rounded-full flex items-center justify-center hover:bg-wine-dark transition-colors">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>

            <div className="bg-white p-10 md:p-12 rounded-[3rem] shadow-2xl border border-stone-100">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-wine-dark uppercase tracking-wider">Nome</label>
                    <input type="text" className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-wine transition-colors" placeholder="Seu nome" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-wine-dark uppercase tracking-wider">E-mail</label>
                    <input type="email" className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-wine transition-colors" placeholder="seu@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-wine-dark uppercase tracking-wider">Assunto</label>
                  <select className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-wine transition-colors appearance-none">
                    <option>Dúvida sobre produtos</option>
                    <option>Pedido online</option>
                    <option>Visita à loja</option>
                    <option>Outros</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-wine-dark uppercase tracking-wider">Mensagem</label>
                  <textarea rows={4} className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-wine transition-colors resize-none" placeholder="Como podemos ajudar?"></textarea>
                </div>
                <button className="w-full bg-wine hover:bg-wine-dark text-white py-5 rounded-2xl font-bold text-lg shadow-xl transition-all hover:scale-[1.02]">
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-wine-dark text-cream py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 wood-texture pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <img 
                  src="/logo.png" 
                  alt="Linguiçaria Zacaria Logo" 
                  className="h-16 w-auto object-contain brightness-0 invert" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <p className="text-cream/60 leading-relaxed">
                Produzindo os melhores embutidos artesanais de Gramado com paixão e tradição desde 1971.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-xl font-bold mb-6">Links Rápidos</h4>
              <ul className="space-y-4 text-cream/60">
                <li><a href="#home" className="hover:text-rustic-gold transition-colors">Início</a></li>
                <li><a href="#store" className="hover:text-rustic-gold transition-colors">Produtos</a></li>
                <li><a href="#about" className="hover:text-rustic-gold transition-colors">Nossa História</a></li>
                <li><a href="#visit" className="hover:text-rustic-gold transition-colors">Visite-nos</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-serif text-xl font-bold mb-6">Produtos</h4>
              <ul className="space-y-4 text-cream/60">
                <li><a href="#store" className="hover:text-rustic-gold transition-colors">Salame Artesanal</a></li>
                <li><a href="#store" className="hover:text-rustic-gold transition-colors">Linguiça Colonial</a></li>
                <li><a href="#store" className="hover:text-rustic-gold transition-colors">Copa e Defumados</a></li>
                <li><a href="#store" className="hover:text-rustic-gold transition-colors">Kits Degustação</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-serif text-xl font-bold mb-6">Newsletter</h4>
              <p className="text-cream/60 mb-6 text-sm">Receba ofertas exclusivas e novidades da Serra Gaúcha.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Seu e-mail" className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-rustic-gold" />
                <button className="bg-rustic-gold text-wine-dark p-2 rounded-xl">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-cream/40 text-sm">
            <p>© 2026 Linguiçaria Zacaria. Todos os direitos reservados.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-cream transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-cream transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
