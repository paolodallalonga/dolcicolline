import React from 'react';
import { ChevronDown, Heart, Shield, Leaf, Mail, Phone, MapPin } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img src="/Public/images/Logo ape dolcicolline.png" alt="Logo Dolci Colline" className="h-14" />
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#prodotti" className="text-amber-800 hover:text-amber-600 transition-colors">I nostri mieli</a>
              <a href="#benessere" className="text-amber-800 hover:text-amber-600 transition-colors">Benessere</a>
              <a href="#biodiversita" className="text-amber-800 hover:text-amber-600 transition-colors">Biodiversità</a>
              <a href="#contatti" className="text-amber-800 hover:text-amber-600 transition-colors">Contatti</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.3)), url('/Public/images/tavola-in-legno-di-una-cucina--sopra-il-tavolo-del.png')`
          }}
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight flex items-center justify-center">
            <img src="/Public/images/Logo ape dolcicolline.png" alt="Logo Dolci Colline" className="h-42 md:h-60 w-auto" style={{transform: 'scaleX(1.3)'}} />
          </h1>
          <p className="text-xl md:text-2xl mb-4 font-light">
            Dal cuore delle colline del Prosecco, patrimonio UNESCO
          </p>
          <p className="text-lg md:text-xl mb-8 text-amber-100 max-w-2xl mx-auto">
            Prodotti autentici e naturali, nati dove la biodiversità incontra la tradizione
          </p>
          <button 
            onClick={() => document.getElementById('prodotti')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <img src="/Public/images/Solo logo ape.png" alt="Solo logo ape" className="w-30 h-6 inline mr-2" /> Mieli Dolcicolline
          </button>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white" />
        </div>
      </section>

      {/* Prodotti Section */}
      <section id="prodotti" className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6 flex items-center justify-center">
              <img src="/Public/images/Solo logo ape.png" alt="Logo Dolci Colline" className="h-10 md:h-12 mr-3" />
              I nostri mieli italiani
            </h2>
            <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
              Ogni vasetto racchiude il profumo dei fiori delle colline e la purezza del lavoro delle api
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Miele Millefiori */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-80 bg-gradient-to-br from-amber-200 to-amber-300 flex items-center justify-center">
                <img src="/Public/images/4-vasetti-di-miele-da-500-gr-in-primo-piano-raggru.png" alt="Miele Millefiori" className="object-contain h-64 w-auto" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-amber-900 mb-4">Miele Italiano Millefiori</h3>
                <p className="text-amber-700 leading-relaxed mb-6">
                  Delicato, profumato e versatile. Perfetto per dolcificare bevande, yogurt e dolci. 
                  Il sapore equilibrato lo rende ideale per tutta la famiglia.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-amber-600 font-semibold">500g</span>
                  <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full transition-colors">
                    Scopri di più
                  </button>
                </div>
              </div>
            </div>

            {/* Miele di Castagno */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-80 bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center">
                <img src="/Public/images/4-vasetti-di-miele-da-500-gr-in-primo-piano-raggru (2) etichette.png" alt="Miele di Castagno" className="object-contain h-64 w-auto" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-amber-900 mb-4">Miele Italiano di Castagno</h3>
                <p className="text-amber-700 leading-relaxed mb-6">
                  Dal gusto deciso e aromatico, con note leggermente amarognole. 
                  Ideale con formaggi stagionati e ricette gourmet raffinate.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-amber-600 font-semibold">500g</span>
                  <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full transition-colors">
                    Scopri di più
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Salute e Benessere */}
      <section id="benessere" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-8">
                ✨ Perché il miele fa bene?
              </h2>
              <p className="text-xl text-amber-700 mb-8 leading-relaxed">
                Il miele non è solo un dolcificante naturale:
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Shield className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-amber-900 mb-2">Ricco di antiossidanti</h3>
                    <p className="text-amber-700">Protegge le cellule dai danni dei radicali liberi</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Heart className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-amber-900 mb-2">Fonte naturale di energia</h3>
                    <p className="text-amber-700">Energia immediata e duratura per corpo e mente</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Shield className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-amber-900 mb-2">Benessere del sistema immunitario</h3>
                    <p className="text-amber-700">Supporta le difese naturali dell'organismo</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Leaf className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-amber-900 mb-2">Proprietà lenitive</h3>
                    <p className="text-amber-700">Effetti antibatterici riconosciuti dalla tradizione</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-3xl p-8 shadow-xl">
                <img src="/Public/images/tavola-in-legno-di-una-cucina--sopra-il-tavolo-del (1).png" alt="Miele e benessere" className="w-full h-48 object-cover rounded-xl mb-6" />
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
                    <img src="/Public/images/Solo logo ape.png" alt="Logo Dolci Colline" className="h-8 mr-2" />
                    Tradizione e benessere
                  </h3>
                  <div className="space-y-4 text-amber-700">
                    <p className="flex items-center">
                      <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                      Il miele calma la gola e favorisce il sonno
                    </p>
                    <p className="flex items-center">
                      <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                      La propoli aiuta le difese immunitarie
                    </p>
                    <p className="flex items-center">
                      <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                      La cera d'api è usata in cosmetica naturale
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biodiversità */}
      <section id="biodiversita" className="py-20 bg-gradient-to-b from-green-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-8 flex items-center justify-center">
              <img src="/Public/images/Solo logo ape.png" alt="Logo Dolci Colline" className="h-10 md:h-12 mr-3" />
               Le api, custodi della natura
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-green-700 leading-relaxed mb-6">
                Le api non producono solo miele: sono fondamentali per la vita sulla Terra.
              </p>
              <p className="text-lg text-green-600 leading-relaxed mb-6">
                Attraverso l'impollinazione, mantengono la biodiversità dei nostri ecosistemi e garantiscono 
                la crescita di frutta, verdura e fiori.
              </p>
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-green-100">
                <img src="/Public/images/tavola-in-legno-di-una-cucina--sopra-il-tavolo-del (2).png" alt="Biodiversità" className="w-full h-48 object-cover rounded-xl mb-6" />
                <p className="text-lg text-green-800 font-medium">
                  Acquistando i nostri prodotti, sostieni un modello agricolo che rispetta l'ambiente 
                  e la natura delle colline di Valdobbiadene.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contatti */}
      <section id="contatti" className="py-20 bg-amber-900 text-white relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('/Public/images/un-tavolo-di-hotel-di-lusso--preparato-per-la-prim.png')`
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 flex items-center justify-center">
              <img src="/Public/images/Solo logo ape.png" alt="Logo Dolci Colline" className="h-10 md:h-12 mr-3" />
              <img src="/Public/images/Logo ape dolcicolline.png" alt="Logo Dolci Colline" className="h-12 md:h-16" />
            </h2>
            <p className="text-xl text-amber-100 mb-12 max-w-2xl mx-auto">
              Vuoi saperne di più sui nostri mieli delle colline UNESCO? Siamo qui per te.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <Mail className="w-8 h-8 text-amber-300" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Email</h3>
                  <a 
                    href="mailto:paolo.dallalonga@gmail.com" 
                    className="text-amber-200 hover:text-amber-100 transition-colors text-lg"
                  >
                    paolo.dallalonga@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <MapPin className="w-8 h-8 text-amber-300" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Zona di produzione</h3>
                  <p className="text-amber-200 text-lg">Colline di Valdobbiadene, Veneto</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6 text-center">Richiedi informazioni</h3>
              <form className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Il tuo nome" 
                  className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <input 
                  type="email" 
                  placeholder="La tua email" 
                  className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <textarea 
                  placeholder="Il tuo messaggio" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300 resize-none"
                />
                <button 
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-semibold transition-colors"
                >
                  Invia messaggio
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img src="/Public/images/Logo ape dolcicolline.png" alt="Logo Dolci Colline" className="h-20" />
            </div>
            <p className="text-amber-300 mb-4">
              Mieli autentici dalle colline del Prosecco UNESCO
            </p>
            <p className="text-sm text-amber-400">
              © 2025 <img src="/Public/images/Logo ape dolcicolline.png" alt="Logo Dolci Colline" className="h-8 inline" />. Tutti i diritti riservati.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;