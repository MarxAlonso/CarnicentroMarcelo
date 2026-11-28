export interface Opcion {
    /** Texto del botón; también es lo que aparece como mensaje del visitante. */
    etiqueta: string;
    /** Respuesta del árbol a la que lleva. */
    id: string;
}

export interface Respuesta {
    texto: string;
    opciones: Opcion[];
    /** Si está, la respuesta ofrece abrir WhatsApp con este mensaje. */
    whatsapp?: { etiqueta: string; url: string };
    enlace?: { etiqueta: string; ruta: string };
}

export interface Message {
    text: string;
    isBot: boolean;
    whatsapp?: Respuesta["whatsapp"];
    enlace?: Respuesta["enlace"];
}
