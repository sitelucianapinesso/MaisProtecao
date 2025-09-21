import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://i.ibb.co/RVVk7k5/nova-logo-site.png" 
              alt="Mais Proteção" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
              Início
            </a>
            <a href="#quem-somos" className="text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
              Quem Somos
            </a>
            <a href="#cursos" className="text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
              Cursos
            </a>
            <a href="#blog" className="text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
              Blog
            </a>
            <a href="#contato" className="text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
              Contato
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <a 
              href="https://wa.me/554199123468?text=Olá! Gostaria de saber mais sobre os treinamentos da Mais Proteção."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#16b79b] text-white px-6 py-2 rounded-md hover:bg-[#14a085] transition-colors duration-200 font-medium"
            >
              Fale Conosco
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-[#006f5c] transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <a href="#inicio" className="block px-3 py-2 text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
                Início
              </a>
              <a href="#quem-somos" className="block px-3 py-2 text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
                Quem Somos
              </a>
              <a href="#cursos" className="block px-3 py-2 text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
                Cursos
              </a>
              <a href="#blog" className="block px-3 py-2 text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
                Blog
              </a>
              <a href="#contato" className="block px-3 py-2 text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium">
                Contato
              </a>
              <div className="pt-2">
                <a 
                  href="https://wa.me/554199123468?text=Olá! Gostaria de saber mais sobre os treinamentos da Mais Proteção."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-[#16b79b] text-white px-6 py-2 rounded-md hover:bg-[#14a085] transition-colors duration-200 font-medium"
                >
                  Fale Conosco
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;