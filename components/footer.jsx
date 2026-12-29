import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin , Github} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F2942] text-white py-12 border-t border-[#29445D] mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Link href="/" className="inline-block mb-4">
            <Image
              src="/autos-metepec-t.png"
              alt="Auto Tianguis Metepec"
              width={160}
              height={80}
              className="h-20 w-40 rounded bg-white object-cover"
            />
          </Link>
          <p className="text-slate-300 text-sm">
            Simplex es una plataforma inteligente para encontrar el auto ideal, consultar anuncios verificados y reservar pruebas de manejo fácilmente.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Menú</h4>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li><Link href="/" className="hover:text-[#FF6B00]">Inicio</Link></li>
            <li><Link href="/cars" className="hover:text-[#FF6B00]">Autos</Link></li>
            <li><Link href="/about-us" className="hover:text-[#FF6B00]">Nosotros</Link></li>
            <li><Link href="/contact-us" className="hover:text-[#FF6B00]">Contacto</Link></li>
            <li><Link href="/admin" className="hover:text-[#FF6B00]">Administración</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-white">Contacto</h4>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={16} /> <a href="mailto:info@Simplex.com" className="hover:text-[#FF6B00]">info@Simplex.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> <a href="tel:+91XXXXXXXXXX" className="hover:text-[#FF6B00]">+52 7225107237</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} /> Toluca, Mexico            </li>
          </ul>
        </div>
        {/* Social */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Síguenos</h4>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook" className="text-slate-300 hover:text-[#FF6B00]">
              <Facebook size={22} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener" aria-label="Twitter" className="text-slate-300 hover:text-[#FF6B00]">
              <Twitter size={22} />
            </a>
            <a href="https://linkedin.com/in/i-atul" target="_blank" rel="noopener" aria-label="LinkedIn" className="text-slate-300 hover:text-[#FF6B00]">
              <Linkedin size={22} />
            </a>
            <a href="https://github.com/i-atul" target="_blank" rel="noopener" aria-label="GitHub" className="text-slate-300 hover:text-[#FF6B00]">
              <Github size={22} />
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 text-center text-slate-400 text-xs space-y-1">
        <div>© {new Date().getFullYear()} Simplex. Todos los derechos reservados.</div>
        <div>Desarrollado por Simplex</div>
      </div>
    </footer>
  );
}
