// import Link from 'next/link';
// import { Phone } from 'lucide-react';
// import { Button } from '@/components/ui/button'; // Предполагается, что у вас есть компонент Button

// export default function Header() {
//   return (
//     <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
//       <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//         <div className="flex items-center space-x-2">
//           {/* Если хотите добавить логотип или иконку: */}
//           {/* <Building className="h-8 w-8 text-amber-600" /> */}
//           <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-amber-600 transition-colors">
//             Dubai Elite
//           </Link>
//         </div>
        
//         <nav className="hidden md:flex items-center space-x-8">
//           <Link
//             href="#services"
//             className="text-gray-600 hover:text-amber-600 transition-all duration-300 hover:scale-110 font-medium"
//           >
//             Services
//           </Link>
//           <Link
//             href="#about"
//             className="text-gray-600 hover:text-amber-600 transition-all duration-300 hover:scale-110 font-medium"
//           >
//             About us
//           </Link>
//           <Link
//             href="#contact"
//             className="text-gray-600 hover:text-amber-600 transition-all duration-300 hover:scale-110 font-medium"
//           >
//             Contacts
//           </Link>
//         </nav>

//         <Button 
//           asChild
//           className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
//         >
//           <Link href="#contact">
//             <Phone className="h-4 w-4 mr-2" />
//             Contact us
//           </Link>
//         </Button>
//       </div>
//     </header>
//   );
// }

"use client"
import Link from 'next/link';
import { Phone, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-amber-600 transition-colors">
            Assel Idenova
          </Link>
        </div>
        
        {/* Десктопное меню */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="#services"
            className="text-gray-600 hover:text-amber-600 transition-all duration-300 hover:scale-110 font-medium"
          >
            Services
          </Link>
          <Link
            href="#about"
            className="text-gray-600 hover:text-amber-600 transition-all duration-300 hover:scale-110 font-medium"
          >
            About us
          </Link>
          <Link
            href="#contact"
            className="text-gray-600 hover:text-amber-600 transition-all duration-300 hover:scale-110 font-medium"
          >
            Contacts
          </Link>
        </nav>

        <div className="flex items-center gap-4">
<Button 
  asChild
  className="hidden md:flex bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
>
  <Link 
    href="https://wa.me/971559873460" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <Phone className="h-4 w-4 mr-2" />
    WhatsApp
  </Link>
</Button>


          {/* Бургер-кнопка для мобилок */}
          <button 
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-amber-600 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Мобильное меню */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 py-4 px-6">
            <nav className="flex flex-col space-y-4">
              <Link
                href="#services"
                className="text-gray-600 hover:text-amber-600 transition-colors font-medium py-2"
                onClick={toggleMenu}
              >
                Services
              </Link>
              <Link
                href="#about"
                className="text-gray-600 hover:text-amber-600 transition-colors font-medium py-2"
                onClick={toggleMenu}
              >
                About us
              </Link>
              <Link
                href="#contact"
                className="text-gray-600 hover:text-amber-600 transition-colors font-medium py-2"
                onClick={toggleMenu}
              >
                Contacts
              </Link>
              <Button 
                asChild
                className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white"
              >
  <Link 
    href="https://wa.me/971559873460" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <Phone className="h-4 w-4 mr-2" />
    WhatsApp
  </Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}