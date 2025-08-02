import Link from 'next/link';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button'; // Предполагается, что у вас есть компонент Button

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* Если хотите добавить логотип или иконку: */}
          {/* <Building className="h-8 w-8 text-amber-600" /> */}
          <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-amber-600 transition-colors">
            Dubai Elite
          </Link>
        </div>
        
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

        <Button 
          asChild
          className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <Link href="#contact">
            <Phone className="h-4 w-4 mr-2" />
            Contact us
          </Link>
        </Button>
      </div>
    </header>
  );
}