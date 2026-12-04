import { Amiri, IBM_Plex_Sans_Arabic, Lora } from "next/font/google";

const lora = Lora({subsets:['latin'],variable:'--font-serif'});

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  style: ['italic', 'normal'],
  variable: '--font-amiri', // This creates a CSS variable
});
const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '700'],
  variable: '--font-ibm',
});



// إعداد خط Amiri للغة العربية


export {
    ibmArabic, amiri, lora
}