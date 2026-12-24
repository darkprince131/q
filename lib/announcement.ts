/* The bar under the navbar. To announce something new, change the text and
   the id: people who closed the old one will then see the new one. */
export const ANNOUNCEMENT = {
  id: "global-support-2026-12",
  text: "New: QudraGen Global 24/7 Technical Support Services",
  short: "New: Global 24/7 Support",
  cta: "See it on LinkedIn",
  href: "https://www.linkedin.com/posts/qudragen_qudragen-globalitsupport-24x7support-activity-7541489120024596480-xeZO",
};

export const BANNER_KEY = "qg-banner-closed";
/* Runs before first paint. */
export const BANNER_BOOT = `try{if(localStorage.getItem(${JSON.stringify(BANNER_KEY)})===${JSON.stringify(ANNOUNCEMENT.id)})document.documentElement.dataset.bar="off"}catch(e){}`;
