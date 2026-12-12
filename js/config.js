/* =====================================================================
   KennelWary · CONFIGURACIÓN DEL SITIO
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para cambiar el número de
   WhatsApp, los links de redes y el píxel de Meta.
   Editá solo lo que está entre comillas "..." y guardá el archivo.
   Instrucciones paso a paso en web/LEEME.md
   ===================================================================== */

/* 1) NÚMERO DE WHATSAPP  >>> REEMPLAZAR <<<
   Formato internacional, SIN "+", sin espacios, sin guiones y sin el 15.
   Argentina = 54, después 9, después código de área sin el 0, después el número.
   Ejemplo: si el celular es (0351) 15-123-4567  ->  "5493511234567"
   Ejemplo: si el celular es (03544) 15-12-3456  ->  "5493544123456"        */
const WHATSAPP_NUMERO = "5493XXXXXXXXX";

/* 2) REDES SOCIALES
   Pegá el link completo del perfil. Si queda vacío (""), el ícono no se muestra.
   Ejemplo: "https://www.instagram.com/kennelwary"                         */
const INSTAGRAM_URL = "";
const FACEBOOK_URL = "";

/* 3) PÍXEL DE META (Facebook / Instagram)
   Pegá solo el número del píxel (ej.: "123456789012345").
   Si queda vacío (""), el píxel NO se carga y la web no usa cookies de terceros.
   Eventos que manda la web cuando el píxel está cargado:
     - "Lead"    -> cuando alguien envía el formulario de lista de espera.
     - "Contact" -> cuando alguien toca cualquier botón de WhatsApp.         */
const PIXEL_ID = "";

/* 4) MENSAJE QUE SE ARMA AL TOCAR LOS BOTONES DE WHATSAPP (no el formulario) */
const WHATSAPP_MENSAJE_GENERAL =
  "Hola, Matías y Caro. Les escribo desde la web de KennelWary y quiero conocer el proceso.";
