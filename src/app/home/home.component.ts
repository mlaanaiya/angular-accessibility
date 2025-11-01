import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  imports: [
    CommonModule,
  ]
})
export class HomeComponent {
  readonly heroFeatures = [
    'Smash burgers sculpt?s fa?on OVNI',
    'Sauces maison boost?es aux ?pices cosmiques',
    'Options v?g?tariennes, halal et ?pic?es sur demande',
  ];

  readonly menuSections = [
    {
      title: 'Smash Burgers',
      highlight: '? partir de 11,90 ?',
      description: 'Steaks smash?s minute, brioche dor?e, fusion de cheddar et de pickles fum?s.',
      items: [
        'Smash 2 ? double steak, cheddar affin?, pickles com?tes',
        'Aliensmash ? sauce secr?te X, oignons confits stellaire',
        'Mars ? bacon caram?lis?, cheddar fum?, roquette orbitale',
      ],
      tag: 'Signatures',
    },
    {
      title: 'Bao Burgers',
      highlight: '? partir de 12,40 ?',
      description: 'Pain bao moelleux, garnitures fusion et sauces inspir?es des galaxies lointaines.',
      items: [
        'Bao2 ? poulet croustillant, mayo yuzu galaxie',
        'BaoRion ? boeuf black Angus, kimchi ultraviolet',
        'Zone 51 ? veggie tempura, sauce saturnienne',
      ],
      tag: 'Bao Lovers',
    },
    {
      title: "Crousty'X Bowls",
      highlight: 'Format M ? L ? XL',
      description: 'Bol g?n?reux, riz parfum?, toppings croquants et sauces en orbite.',
      items: [
        'Chicken ? poulet croustillant, ma?s grill?, sauce galaxy ranch',
        'Tha? ? poulet marin? lait de coco, cacahu?tes torr?fi?es',
        'Curry ? l?gumes r?tis, sauce coco curry, coriandre fra?che',
      ],
      tag: 'Energy Boost',
    },
    {
      title: 'Tex Mex & Sides',
      highlight: 'D?s 4,50 ?',
      description: 'Accompagnements ? partager: fritures maison, gyozas et tenders plan?taires.',
      items: [
        'Frites fra?ches taill?es main + 6 dips cosmiques',
        'Gyozas poulet & l?gumes X4 / X6 / X9',
        'Tenders croustillants relev?s fa?on m?t?orite',
      ],
      tag: '? partager',
    },
  ];

  readonly experienceHighlights = [
    {
      title: 'D?cor immersif',
      description: 'N?ons ultraviolet, cockpit OVNI et ambiance sonore futuriste pour un voyage total.',
    },
    {
      title: 'Bar ? sauces',
      description: 'Douze recettes exclusives: Saturn Spicy, Orion Truffle, Com?te Pistache sucr?e.',
    },
    {
      title: 'Service Hyperdrive',
      description: 'Click & collect, livraison multi-plateformes et bornes tactiles en restaurant.',
    },
  ];

  readonly sweetGalaxy = [
    {
      title: 'Milkshakes Stellaires',
      price: '4,50 ?',
      details: [
        'Base vanille ou chocolat, lait fermier',
        'Toppings au choix: cookie com?te, pistache, caramel orbital',
        'Option chantilly stellaire et nappage double',
      ],
    },
    {
      title: 'Com?tes sucr?es',
      price: '5,90 ?',
      details: [
        'Cr?pe Kinder Bueno White, sauce chocolat m?t?ore',
        'Gaufre pistache/fraise, ?clats de noisettes caram?lis?es',
        'Suppl?ments au choix: fruits frais, coulis, glace artisanale',
      ],
    },
    {
      title: 'Smoothies Orbitaux',
      price: '4,90 ?',
      details: [
        'Kiwi / Banane ? shot vitamin?',
        'Mangue / Framboise ? boost tropical',
        'Myrtille / Coco ? escale rafra?chissante',
      ],
    },
  ];

  readonly hours = [
    { label: 'Lundi - Jeudi', value: '11h30 ? 23h00' },
    { label: 'Vendredi - Samedi', value: '11h30 ? 01h00' },
    { label: 'Dimanche', value: '17h00 ? 23h00' },
  ];

  readonly contactActions = [
    'Commandez sur Uber Eats, Deliveroo ou en click & collect',
    'R?servations groupes & anniversaires: contact@x-burger.fr',
    'Service ?v?nementiel & privatisations sur devis',
  ];
}
