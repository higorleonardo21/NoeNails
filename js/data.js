/**
 * NoeNails - Datos editables del sitio
 *
 * Aquí puedes cambiar fácilmente el número de WhatsApp, los servicios,
 * las fotos de la galería, los horarios y los datos de contacto/redes.
 * No necesitas tocar el HTML para actualizar esta información.
 */

const NOENAILS_DATA = {
  // Número real con código de país (sin +, espacios ni guiones).
  // Ejemplo México: "5215512345678" | Colombia: "573001234567" | España: "34600123456"
  whatsappNumber: "5210000000000",

  // Tarjetas de servicios y precios
  services: [
    {
      title: "Manicura Semipermanente",
      price: "$15",
      meta: "Duración aprox: 60 min",
      description:
        "Limpieza de cutícula, limado y esmaltado en gel de larga duración con brillo intacto hasta por 3 semanas.",
      whatsappService: "Manicura Semipermanente",
      buttonText: "Reservar este servicio",
    },
    {
      title: "Kapping / Baño de Gel",
      price: "$20",
      meta: "Duración aprox: 75 min",
      description:
        "Capa protectora sobre tu uña natural para fortalecerla, evitar quiebres y ayudar a que crezca sana.",
      whatsappService: "Kapping / Baño de Gel",
      buttonText: "Reservar este servicio",
    },
    {
      title: "Soft Gel (Extensiones)",
      price: "$28",
      meta: "Duración aprox: 90 min",
      description:
        "Extensiones ligeras y naturales con tips de gel de cobertura total. Incluye un color liso semipermanente.",
      whatsappService: "Soft Gel (Extensiones)",
      buttonText: "Reservar este servicio",
    },
    {
      title: "Nail Art Personalizado",
      price: "+$5",
      meta: "Adicional por diseño",
      description:
        "Francesitas, efecto aura, chrome, pedrería o diseños a mano alzada adaptados a tu inspiración.",
      whatsappService: "un diseño de Nail Art",
      buttonText: "Consultar diseño",
    },
  ],

  // Tarjetas de la galería de diseños.
  // Cuando tengas tus fotos en assets/img/, coloca la ruta en `image`
  // (ej. "assets/img/diseno-1.jpg") y se mostrará automáticamente la imagen real.
  gallery: [
    {
      title: "Foto 1",
      subtitle: "French Nude",
      tone: "tone-1",
      image: "",
      alt: "Manicura French Nude",
    },
    {
      title: "Foto 2",
      subtitle: "Efecto Glazed",
      tone: "tone-2",
      image: "",
      alt: "Uñas con efecto Glazed",
    },
    {
      title: "Foto 3",
      subtitle: "Soft Gel Minimal",
      tone: "tone-3",
      image: "",
      alt: "Extensiones Soft Gel estilo minimal",
    },
    {
      title: "Foto 4",
      subtitle: "Nail Art Floral",
      tone: "tone-4",
      image: "",
      alt: "Diseño de Nail Art floral",
    },
  ],

  // Horarios de atención
  hours: [
    { label: "Lunes a Viernes:", value: "9:00 AM – 6:30 PM" },
    { label: "Sábados:", value: "9:00 AM – 3:00 PM" },
    { label: "Domingos:", value: "Cerrado" },
  ],

  // Ubicación y redes sociales (puedes agregar `url` opcional si quieres enlace clicable)
  contact: [
    { label: "Zona:", value: "Tu ciudad / barrio aquí" },
    { label: "Instagram:", value: "@noenails", url: "" },
    { label: "TikTok:", value: "@noenails", url: "" },
  ],
};
