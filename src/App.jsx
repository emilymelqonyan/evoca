import { useState } from "react";

export default function App() {
  const [tab, setTab] = useState("deposits");

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-gray-800">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
          

            <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-gray-700">
              <a href="#" className="hover:text-blue-600">Վարկեր</a>
              <a href="#" className="hover:text-blue-600">Քարտեր</a>
              <a href="#" className="text-blue-600 font-bold">Ավանդներ</a>
              <a href="#" className="hover:text-blue-600">Հաշիվներ</a>
              <a href="#" className="hover:text-blue-600">Փոխանցումներ</a>
              <a href="#" className="hover:text-blue-600">Արժեթղթեր</a>
              <a href="#" className="hover:text-blue-600">EvocaSALARY</a>
            </nav>
          </div>

          <button className="bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded">
            EvocaONLINE
          </button>
        </div>
      </header>

      <div className="bg-blue-950 text-white">
        <div className="max-w-6xl mx-auto px-4 flex gap-8 text-xs">
          

        </div>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <div className="text-xs text-gray-500 mb-4">
          Անհատ • Ավանդներ • Ավանդներ
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">Ավանդներ</h1>

        
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 flex flex-col md:flex-row gap-6 shadow-sm">
              

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    Դասական ավանդ
                  </h2>
                  <p className="text-sm text-gray-600 mb-6">
                  Ձեր անհոգ ապագայի համար առաջարկում ենք ավելացնել Ձեր խնայողությունները՝ ներդնելով Դասական ավանդ՝ կայուն և բարձր եկամտաբերությամբ:
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    <div>
                      <p className="text-xs text-gray-400">Սկսած</p>
                      <p className="text-xl font-bold text-blue-600">100,000 ֏</p>
                      <p className="text-xs text-gray-400">Գումար</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">.</p>
                      <p className="text-xl font-bold text-blue-600">31-1,825 օր</p>
                      <p className="text-xs text-gray-400">Ժամկետ</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Մինչև</p>
                      <p className="text-xl font-bold text-blue-600">10.5% ֏</p>
                      <p className="text-xs text-gray-400">Տոկոսադրույք</p>
                    </div>
<div>
                      <p className="text-xs text-gray-400">Սկսած</p>
                      <p className="text-xl font-bold text-blue-600">100,000 ֏</p>
                      <p className="text-xs text-gray-400">Համալրման հնարավորություն</p>
                    </div>
                  </div>
                </div>

                <div>
                
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 flex flex-col md:flex-row gap-6 shadow-sm">
             

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    Մանկական ավանդ
                  </h2>
                  <p className="text-sm text-gray-600 mb-6">
                    Ձեր երեխայի անհոգ ապագայի համար առաջարկում ենք ներդնել «Մանկական» ավանդ: «Մանկական» ժամկետային ավանդն ավանդն ընդունում ենք ֆիզիկական անձանցից` երեխաների անունով ներդնելու պայմանով:
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    <div>
                      <p className="text-xs text-gray-400">Սկսած</p>
                      <p className="text-xl font-bold text-blue-600">100,000 ֏</p>
                      <p className="text-xs text-gray-400">Գումար</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Մինչև</p>
                      <p className="text-xl font-bold text-blue-600">18 լրանալը</p>
                      <p className="text-xs text-gray-400">Ժամկետ</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">.</p>
                      <p className="text-xl font-bold text-blue-600">9.5% ֏</p>
                      <p className="text-xs text-gray-400">Տոկոսադրույք</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Սկսած</p>
                      <p className="text-xl font-bold text-blue-600">40,000 ֏</p>
                      <p className="text-xs text-gray-400">Համալրման հնարավորություն</p>
                    </div>
                  </div>
                </div>

                <div>
                  
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 flex flex-col md:flex-row gap-6 shadow-sm">
              

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    Ավանդ Evoca Online
                  </h2>
                  <p className="text-sm text-gray-600 mb-6">
                    Ցանկանու՞մ եք ներդնել ավանդ բարձր տոկոսադրույքով, բայց չունե՞ք ժամանակ։ Ձևակերպե՛ք EvocaONLINE ավանդ՝ առանց բանկ այցելելու, իսկ մենք բարձր տոկոսադրույքը կփոխանցենք Ձեր էլ. հասցեին:
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
<div>
                      <p className="text-xs text-gray-400">Սկսած</p>
                      <p className="text-xl font-bold text-blue-600">100,000 ֏</p>
                      <p className="text-xs text-gray-400">Գումար</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">.</p>
                      <p className="text-xl font-bold text-blue-600">31-1,825 օր</p>
                      <p className="text-xs text-gray-400">Ժամկետ</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Մինչև</p>
                      <p className="text-xl font-bold text-blue-600">10.75% ֏</p>
                      <p className="text-xs text-gray-400">Տոկոսադրույք</p>
                    </div>
                  </div>
                </div>

                <div>
                  
                </div>
              </div>
            </div>
          </div>
         
          
        

        
      </main>

      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 text-xs text-gray-600">
          <div className="space-y-2">
            <img src="/images/evoca-logo.png" alt="evocaBANK" className="h-6 mb-3" />
            <p>ք. Երևան, 0010,</p>
            <p>Հանրապետության 44/2</p>
            <p className="pt-2">Evocabank-ը վերահսկվում է Հայաստանի Հանրապետության Կենտրոնական բանկի կողմից</p>
            <p className="text-gray-400 pt-2">1990-2026 © Evocabank</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-gray-900 mb-3">Բանկի մասին</h3>
            <p><a href="" className="hover:text-blue-600">Մեր մասին</a></p>
            <p><a href="" className="hover:text-blue-600">Ղեկավարություն</a></p>
            <p><a href="" className="hover:text-blue-600">Բաժնետերեր</a></p>
            <p><a href="" className="hover:text-blue-600">Հաշվետվություններ</a></p>
            <p><a href="" className="hover:text-blue-600">Իրավական ակտեր</a></p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-gray-900 mb-3">Օգտակար հղումներ</h3>
            <a href="#" className="hover:text-blue-600">Հաճախորդի իրավունքներ</a>
            <a href="#" className="hover:text-blue-600"> Հաճախորդի ռեզիդենտության չափանիշներ</a>
            <a href="#" className="hover:text-blue-600"> Կարգավորում</a>
            <a href="#" className="hover:text-blue-600">Գաղտնիության քաղաքականություն</a>
            <a href="#" className="hover:text-blue-600">Գաղտնիության քաղաքականություն</a>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-gray-900 mb-3">Այլ հղումներ</h3>
            <a href="#" className="hover:text-blue-600">EvocaONLINE</a>
            <a href="#" className="hover:text-blue-600">Պահատուփեր</a>
            <a href="#" className="hover:text-blue-600">Գաղտնիության քաղաքականություն</a>
            <a href="#" className="hover:text-blue-600">Dibrary </a>
            <a href="#" className="hover:text-blue-600">Կայքի քարտեզ</a>
          </div>

          <div className="space-y-3">
            
            <p className="pt-2"><a href="#" className="hover:text-blue-600">Բանկի հասցեները և աշխատաժամերը</a></p>
            <p><a href="#" className="hover:text-blue-600">Կապ մեզ հետ</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
