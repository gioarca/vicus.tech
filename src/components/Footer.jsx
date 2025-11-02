import React from "react";
import { Phone, Mail, MapPin, BrainCircuit } from "lucide-react";

const Footer = () => {
  return (
    <div>
      {/* Footer da usare */}
      <footer className=" text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 mb-8">
            <div>
              <h1 className="text-xl flex gap-2">
                <BrainCircuit />
              </h1>
              {/* <p className="text-sm mb-4 mt-4">
                Leader nelle fondazioni speciali dal 1995
              </p>
              <img src="/associata-CVE.png" alt="" className="h-24" /> */}
            </div>

            {/* <div>
              <h4 className="font-bold mb-4">Servizi</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Pali Trivellati
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Micropali
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Diaframmi
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Jet Grouting
                  </a>
                </li>
              </ul>
            </div> */}

            {/* <div>
              <h4 className="font-bold mb-4">Azienda</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Chi Siamo
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Il Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Certificazioni
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Lavora con Noi
                  </a>
                </li>
              </ul>
            </div> */}

            <div>
              <h4 className="font-bold mb-4">Contatti</h4>
              <ul className="space-y-3 text-sm">
                {/* <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1 text-blue-400 shrink-0" />
                  <span>
                    Zona Industriale, via Marco Fanno, 2
                    <br />
                    31030 Casier (TV) - Italia
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <a
                    href="tel:+39 340 4881139"
                    className="hover:text-blue-400 transition-colors"
                  >
                    +39 340 4881139
                  </a>
                </li> */}
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <a
                    href="mailto:borghisud@gmail.com"
                    className="hover:text-blue-400 transition-colors"
                  >
                    borghisud@gmail.com
                  </a>
                </li>
              </ul>

              {/* <div className="flex gap-3 mt-10">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <a href="">
                    <span className="text-white font-bold">in</span>
                  </a>
                </div>
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <a
                    href="https://www.instagram.com/vicus_ita/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="https://static.vecteezy.com/system/resources/previews/014/414/683/non_2x/instagram-black-logo-on-transparent-background-free-vector.jpg"
                      alt="Instagram"
                      className="w-auto h-auto object-cover"
                    />
                  </a>
                </div>
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <a href="">
                    <span className="text-white font-bold">f</span>
                  </a>
                </div>

                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <span className="text-white font-bold"></span>
                </div>
              </div> */}
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row text-center justify-between items-center gap-4 text-sm">
            <p>&copy; 2025 Vicus - Tutti i diritti riservati</p>
            {/* <p className="max-w-4xl mx-auto text-lg text-gray-700 mb-8 px-4">
        P.Iva IT03678650262 | Zona Industriale, via Marco Fanno, 2 | 31030
        Casier - Treviso - Italia | R.E.A. 123456 Reg. Imp. C.C. Venezia e
        Rovigo | Cap. Soc. € 11.000,00 |{" "}
        <a className="underline text-red-200" href="/">
          informativa privacy
        </a>{" "}
        | <a href="/">cookie</a>
      </p> */}
            {/* <div className="flex gap-6">
              <a href="/" className="hover:text-blue-400 transition-colors">
                Privacy Policy
              </a>
              <a href="/" className="hover:text-blue-400 transition-colors">
                Cookie Policy
              </a>
              <a href="/" className="hover:text-blue-400 transition-colors">
                Note Legali
              </a>
            </div> */}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
