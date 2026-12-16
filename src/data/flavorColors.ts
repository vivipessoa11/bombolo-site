/**
 * Colour of every flavour: [gelato, ripple]. Used by the signora's dress.
 * A new flavour without an entry falls back to its category colour.
 */
import type { FlavorCategory } from './flavors';

export type FlavorColor = [gelato: string, ripple: string];

const CATEGORY_COLOR: Record<FlavorCategory, FlavorColor> = {
   crema: ['#EBD9B4', '#D9BE8C'],
   chocolate: ['#6E4128', '#48271A'],
   sorbet: ['#E08A4A', '#C96B34'],
   nosugar: ['#E6DCC3', '#CBBB95'],
};

const COLORS: Record<string, FlavorColor> = {
   melomakarono: ['#C98B45', '#7C4A22'],
   kourabies: ['#EFE3CC', '#CFA873'],
   pistacchio: ['#AEB169', '#7F8A3F'],
   nocciolla: ['#C29B6C', '#946A3E'],
   tiramisu: ['#E2C79B', '#5B3623'],
   mokka: ['#A87A52', '#6B4429'],
   stracciatella: ['#EFE6D3', '#3B221A'],
   biscotto: ['#E9DFCB', '#33241F'],
   kaimaki: ['#F0EADB', '#D8CDB2'],
   'fior-di-latte': ['#F3ECDD', '#E0D4BA'],
   malaga: ['#E3CC9F', '#5C2B33'],
   'crema-di-nona': ['#F0D583', '#B9824A'],
   pavlova: ['#F2E2DC', '#C0303B'],
   belem: ['#D29A51', '#9C5E24'],
   banoffee: ['#EBCF82', '#A9692C'],
   vanilla: ['#F0DDA6', '#D9BC72'],
   'yogurt-frutti-di-bosco': ['#EFE6E2', '#6B2346'],
   'yogurt-visciole': ['#EFE6E2', '#7E1727'],
   'cheese-cake': ['#F1E3C6', '#B4303A'],
   'lotus-biscoff': ['#C98A4E', '#8C5022'],
   cioccolato: ['#75452B', '#4F2B1B'],
   gianduja: ['#8A5A39', '#57331F'],
   ferrero: ['#7A4C2E', '#C29B6C'],
   nutella: ['#6A3C25', '#B58A5B'],
   bounty: ['#EFE8DA', '#4F2B1B'],
   snickers: ['#CFA468', '#5B3320'],
   bitter: ['#3A2019', '#1F100C'],
   'ciocco-mars': ['#6C3F28', '#C4873D'],
   'kinder-bueno': ['#DDBF94', '#6A3C25'],
   'carioca-grand-marnier': ['#6A3B24', '#D0812F'],
   'lila-pause': ['#C9A3B0', '#6A3C25'],
   'ciocco-frutti-di-bosco': ['#5B3022', '#7A2148'],
   'dubai-chocolate': ['#5B3322', '#9BA650'],
   banana: ['#EFD88C', '#DDBB5C'],
   mango: ['#EBA237', '#D57F1E'],
   fragola: ['#CC2F34', '#A01A24'],
   limone: ['#F1E79A', '#DDCB55'],
   framboise: ['#C02550', '#8F1239'],
   'passion-fruit': ['#E9B02F', '#7A4A16'],
   mirtillo: ['#5E3B70', '#3D2450'],
   'pistacchio-0': ['#B7B97B', '#8C9450'],
   'cioccolato-0': ['#75452B', '#4F2B1B'],
   'fior-di-latte-0': ['#F3ECDD', '#E0D4BA'],
   'fragola-0': ['#CC2F34', '#A01A24'],
};

export const flavorColor = (id: string, category: FlavorCategory): FlavorColor => COLORS[id] ?? CATEGORY_COLOR[category];
