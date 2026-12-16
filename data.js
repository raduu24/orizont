/* Configurația expoziției Orizont.
   Păstrează ghilimelele pentru texte și parantezele drepte pentru liste.
   autoare: numele complet sau unul dintre codurile din echipa de mai jos.
   efect: "vertical", "orizontal", "lupa", "tranzitie" sau "progresiv".
   tehnici: o listă de denumiri între ghilimele, separate prin virgulă.
   Fără o fotografie în images/edited se vede doar originalul.
   Legenda despre peisaj e opțională. Descrierea editării îi ia locul. */

window.ORIZONT = {
  universitate: "Academia de Studii Economice din București",
  facultate: "Facultatea de Marketing",
  master: "Masterul Marketing Online",
  an: "I",
  grupa: "1MO1",
  seria: "",
  echipa: [
    { cod: "anamaria", nume: "Constantinescu", prenume: "Anamaria Alexandra" },
    { cod: "bianca", nume: "Dinculescu", prenume: "Bianca" },
    { cod: "irina", nume: "Aldescu", prenume: "Irina Maria" }
  ],

  // Lucrările folosite și ca imagini de copertă, în ordinea afișării.
  coperte: ["03", "06", "09"],

  lucrari: [
    {
      id: "01", categorie: "Munte", titlu: "Drumul prin poiană",
      original: "images/original/01.jpg", editata: "images/edited/01.jpg",
      latime: 1536, inaltime: 2048,
      alt: "Potecă printre florile unei poieni, la marginea unei păduri de conifere.",
      legenda: "Dincolo de florile de pe margine, poteca se pierde printre brazi.",
      descriere: "", tehnici: [], autoare: "", efect: "vertical"
    },
    {
      id: "02", categorie: "Munte", titlu: "Iarna de sus",
      original: "images/original/02.jpg", editata: "images/edited/02.jpg",
      latime: 1536, inaltime: 2048,
      alt: "Pantă acoperită cu zăpadă deasupra unei văi împădurite, sub un cer brăzdat de nori.",
      legenda: "La marginea pădurii, albul zăpezii se întâlnește cu umbra norilor.",
      descriere: "", tehnici: [], autoare: "", efect: "orizontal"
    },
    {
      id: "03", categorie: "Munte", titlu: "Lacul dintre culmi",
      original: "images/original/03.jpg", editata: "images/edited/03.jpg",
      latime: 2048, inaltime: 1536, pozitie: "48% 74%",
      alt: "Lac albastru între culmi împădurite, văzut de pe o pajiște de munte.",
      legenda: "De pe pajiște, lacul pare un fir de lumină strecurat printre culmi.",
      descriere: "", tehnici: [], autoare: "", efect: "lupa"
    },
    {
      id: "04", categorie: "Mare", titlu: "Ape de turcoaz",
      original: "images/original/04.jpg", editata: "images/edited/04.jpg",
      latime: 1200, inaltime: 1600,
      alt: "O ambarcațiune lasă o dâră albă pe marea turcoaz, lângă țărmul stâncos.",
      legenda: "Printre stâncile de la mal se văd, prin apă, toate nuanțele de albastru.",
      descriere: "", tehnici: [], autoare: "", efect: "tranzitie"
    },
    {
      id: "05", categorie: "Mare", titlu: "Țărm de piatră",
      original: "images/original/05.jpg", editata: "images/edited/05.jpg",
      latime: 1200, inaltime: 1600,
      alt: "Promontoriu stâncos scăldat în lumină, între marea albastră și cerul cu nori.",
      legenda: "O fâșie îngustă de piatră desparte cerul de mare.",
      descriere: "", tehnici: [], autoare: "", efect: "progresiv"
    },
    {
      id: "06", categorie: "Mare", titlu: "În urma luminii",
      original: "images/original/06.jpg", editata: "images/edited/06.jpg",
      latime: 1200, inaltime: 1600, pozitie: "46% 57%",
      alt: "Barcă pe mare la apus, cu siajul luminat în portocaliu.",
      legenda: "Soarele a coborât după coastă. În urma bărcii, valurile încă îi poartă lumina.",
      descriere: "", tehnici: [], autoare: "", efect: "vertical"
    },
    {
      id: "07", categorie: "Oraș", titlu: "O stradă spre lac",
      original: "images/original/07.jpg", editata: "images/edited/07.jpg",
      latime: 900, inaltime: 1600,
      alt: "Stradă îngustă cu terase și balcoane, cu lacul și muntele în depărtare.",
      legenda: "Printre balcoane și felinare, o privire spre apa din vale.",
      descriere: "", tehnici: [], autoare: "", efect: "orizontal"
    },
    {
      id: "08", categorie: "Oraș", titlu: "Ora de chihlimbar",
      original: "images/original/08.jpg", editata: "images/edited/08.jpg",
      latime: 900, inaltime: 1600,
      alt: "Stradă pietruită între fațade portocalii, în lumina caldă a serii.",
      legenda: "Lumina rămasă pe fațadele ocru ajunge până la capătul străzii.",
      descriere: "", tehnici: [], autoare: "", efect: "lupa"
    },
    {
      id: "09", categorie: "Oraș", titlu: "Deasupra Florenței",
      original: "images/original/09.jpg", editata: "images/edited/09.jpg",
      latime: 739, inaltime: 1600, pozitie: "50% 56%",
      alt: "Cupola catedralei din Florența deasupra acoperișurilor, cu dealuri în fundal.",
      legenda: "Peste acoperișuri, cupola se ridică la înălțimea dealurilor din depărtare.",
      descriere: "", tehnici: [], autoare: "", efect: "progresiv"
    }
  ]
};
