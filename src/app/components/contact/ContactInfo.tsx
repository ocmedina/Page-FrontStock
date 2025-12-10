"use client";

import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";
import { FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import { useModal } from "../../context/ModalContext";

export default function ContactInfo() {
  const { openDemoModal } = useModal();
  return (
    <div className="space-y-8">
      {/* Contact Methods */}
      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex items-start gap-4 hover:shadow-md transition-shadow duration-300">
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0 text-indigo-600">
            <HiMail className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Email</h3>
            <p className="text-slate-600">frontio.web@gmail.com</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex items-start gap-4 hover:shadow-md transition-shadow duration-300">
          <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center shrink-0 text-violet-600">
            <HiPhone className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Teléfono</h3>
            <p className="text-slate-600">+54 9 2604-407734</p>
            <p className="text-sm text-slate-500">Lun - Vie: 9:00 - 18:00</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex items-start gap-4 hover:shadow-md transition-shadow duration-300">
          <div className="w-12 h-12 bg-fuchsia-50 rounded-xl flex items-center justify-center shrink-0 text-fuchsia-600">
            <HiLocationMarker className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Ubicación</h3>
            <p className="text-slate-600">Mendoza, Argentina</p>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Síguenos</h2>
        <div className="flex gap-4">
          <a
            href="https://www.instagram.com/frontstock.ar/"
            className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600 hover:bg-pink-50 hover:text-pink-600 transition-all duration-300"
          >
            <FaInstagram className="w-6 h-6" />
          </a>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl shadow-lg p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-4">¿Prefieres una Demo?</h2>
          <p className="mb-6 text-indigo-100">
            Agenda una demostración personalizada y descubre cómo FrontStock
            puede transformar tu negocio.
          </p>
          <button
            onClick={openDemoModal}
            className="w-full px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-colors"
          >
            Agendar Demo Gratuita
          </button>
        </div>
      </div>
    </div>
  );
}
