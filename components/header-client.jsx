"use client";

import { useState } from "react";
import { Heart, CarFront, LayoutDashboard, ArrowLeft, Menu, LogOut } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { Button } from "./ui/button";

export default function HeaderClient({ isAdminPage, isAdmin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const signedIn = Boolean(session?.user);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/cars", label: "Autos" },
    { href: "/about-us", label: "Nosotros" },
    { href: "/contact-us", label: "Contacto" },
  ];

  return (
    <header className="fixed top-0 w-full bg-[#0F2942] text-white backdrop-blur-md z-50 border-b border-[#29445D]">
      <nav className="mx-auto px-4 py-4 flex items-center justify-between">
        <Link href={isAdminPage ? "/admin" : "/"} className="flex items-center">
          <Image
            src="/autos-metepec.png"
            alt="Auto Tianguis Metepec"
            width={160}
            height={80}
            className="h-20 w-40 object-cover"
            priority
          />
        </Link>

        <div className="hidden md:flex cursor-pointer items-center space-x-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-white hover:text-[#FF6B00] font-medium transition-colors">{link.label}</Link>
          ))}
        </div>

        <button aria-label="Abrir menú" onClick={() => setMenuOpen((open) => !open)} className="md:hidden p-2 rounded text-white hover:bg-[#1D3B57]" type="button">
          <Menu size={28} />
        </button>

        <div className="hidden md:flex items-center space-x-4 ml-6">
          {isAdminPage ? (
            <Link href="/"><Button variant="outline" className="flex items-center gap-2"><ArrowLeft size={18} />Volver al inicio</Button></Link>
          ) : (
            <>
              {signedIn && !isAdmin && (
                <Link href="/reservations"><Button variant="outline"><CarFront size={18} /><span className="hidden md:inline">Pruebas de manejo</span></Button></Link>
              )}
              {signedIn && (
                <Link href="/saved-cars"><Button><Heart size={18} /><span className="hidden md:inline">Favoritos</span></Button></Link>
              )}
              {signedIn && isAdmin && (
                <Link href="/admin"><Button variant="outline"><LayoutDashboard size={18} />Panel de control</Button></Link>
              )}
            </>
          )}
          {!signedIn && !isAdminPage && <Link href="/sign-in"><Button variant="outline">Iniciar sesión</Button></Link>}
          {signedIn && (
            <Button variant="outline" onClick={async () => authClient.signOut()}><LogOut size={18} />Cerrar sesión</Button>
          )}
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg z-50">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="text-gray-700 font-medium">{link.label}</Link>
            ))}
            {!signedIn && <Link href="/sign-in"><Button variant="outline" className="w-full">Iniciar sesión</Button></Link>}
            {signedIn && <Button variant="outline" className="w-full" onClick={async () => authClient.signOut()}>Cerrar sesión</Button>}
          </div>
        </div>
      )}
    </header>
  );
}
