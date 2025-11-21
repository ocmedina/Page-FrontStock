export default function ContactForm() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">
        Envíanos un mensaje
      </h2>
      <form className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-sm font-medium text-slate-700"
            >
              Nombre completo
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all duration-200 bg-slate-50 focus:bg-white"
              placeholder="Juan Pérez"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700"
            >
              Email profesional
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all duration-200 bg-slate-50 focus:bg-white"
              placeholder="juan@empresa.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="subject"
            className="text-sm font-medium text-slate-700"
          >
            Asunto
          </label>
          <select
            id="subject"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all duration-200 bg-slate-50 focus:bg-white text-slate-600"
          >
            <option value="">Selecciona una opción</option>
            <option value="sales">Ventas</option>
            <option value="support">Soporte Técnico</option>
            <option value="partnership">Partnership</option>
            <option value="other">Otro</option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="message"
            className="text-sm font-medium text-slate-700"
          >
            Mensaje
          </label>
          <textarea
            id="message"
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all duration-200 bg-slate-50 focus:bg-white resize-none"
            placeholder="¿En qué podemos ayudarte?"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-1 transition-all duration-300"
        >
          Enviar Mensaje
        </button>
      </form>
    </div>
  );
}
