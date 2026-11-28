import { cortesPorTipo, type TipoCarne } from '@/content/catalogo';
import {
    DELIVERY,
    ENVIO,
    FORMAS_DE_PAGO,
    HOURS_DISPLAY,
    direccionCompleta,
    whatsappPedidoUrl,
    whatsappUrl,
} from '@/lib/site';
import type { Opcion, Respuesta } from '../types/chatbot.types';

/**
 * Árbol de respuestas del asistente.
 *
 * Todos los datos (precios, horario, dirección, envío) salen del catálogo y de
 * `lib/site.ts`: el asistente no puede decir algo distinto que la web.
 */

export const INITIAL_MESSAGE =
    '¡Hola! Soy el asistente de Carnicentro Marcelo. Elige una opción o escribe tu duda.';

export const MENU: Opcion[] = [
    { etiqueta: '🚚 Envíos', id: 'envios' },
    { etiqueta: '🛒 Cómo pedir', id: 'pedido' },
    { etiqueta: '🥩 Precios de res', id: 'res' },
    { etiqueta: '🐷 Precios de cerdo', id: 'cerdo' },
    { etiqueta: '🕖 Horario', id: 'horario' },
    { etiqueta: '📍 Ubicación', id: 'ubicacion' },
    { etiqueta: '💳 Formas de pago', id: 'pago' },
];

const VOLVER: Opcion = { etiqueta: '↩ Menú principal', id: 'menu' };

const consultarEnvio = {
    etiqueta: 'Coordinar envío por WhatsApp',
    url: whatsappPedidoUrl('Hola, quiero hacer un pedido con envío.'),
};

const hacerPedido = {
    etiqueta: 'Pedir por WhatsApp',
    url: whatsappPedidoUrl('Hola, quiero hacer un pedido. Necesito:'),
};

const OPCIONES_ENVIO: Opcion[] = [
    { etiqueta: '¿Cuánto cuesta el envío?', id: 'envio-costo' },
    { etiqueta: '¿Hay pedido mínimo?', id: 'envio-minimo' },
    { etiqueta: '¿A qué distritos llegan?', id: 'envio-cobertura' },
    { etiqueta: '¿Con cuánta anticipación?', id: 'envio-plazo' },
    VOLVER,
];

const respuestaEnvio = (texto: string, id: string): Respuesta => ({
    texto,
    opciones: OPCIONES_ENVIO.filter((o) => o.id !== id),
    whatsapp: consultarEnvio,
    enlace: { etiqueta: 'Ver cómo funciona el envío', ruta: ENVIO.ruta },
});

const categoriasDe = (tipo: TipoCarne) =>
    Array.from(new Set(cortesPorTipo(tipo).map((c) => c.categoria)));

const menuCarne = (tipo: TipoCarne): Respuesta => ({
    texto: `¿Qué categoría de ${tipo} quieres ver?`,
    opciones: [
        ...categoriasDe(tipo).map((categoria) => ({
            etiqueta: categoria,
            id: `cat:${tipo}:${categoria}`,
        })),
        VOLVER,
    ],
});

const listaDeCortes = (tipo: TipoCarne, categoria: string): Respuesta => {
    const lineas = cortesPorTipo(tipo)
        .filter((c) => c.categoria === categoria)
        .map((c) => `• ${c.nombre}: S/ ${c.precio.toFixed(2)} por kg`);

    return {
        texto: `${categoria}:\n${lineas.join('\n')}\n\n${ENVIO.corto}.`,
        opciones: [
            { etiqueta: `Otras categorías de ${tipo}`, id: tipo },
            { etiqueta: '🚚 Envíos', id: 'envios' },
            VOLVER,
        ],
        whatsapp: hacerPedido,
    };
};

const RESPUESTAS: Record<string, Respuesta> = {
    menu: { texto: '¿En qué más te ayudo?', opciones: MENU },
    saludo: { texto: '¡Hola! ¿En qué puedo ayudarte?', opciones: MENU },
    envios: respuestaEnvio(`Sí, hacemos envíos. ${ENVIO.detalle}`, 'envios'),
    'envio-costo': respuestaEnvio(
        'El envío se cobra aparte del precio de la carne. El costo depende de tu distrito y lo coordinamos contigo por WhatsApp antes de confirmar el pedido.',
        'envio-costo'
    ),
    'envio-minimo': respuestaEnvio(
        `Hacemos envíos para pedidos de más de ${DELIVERY.minimoKg} kilos. Puedes combinar varios cortes. Si pides menos, puedes recoger en el local.`,
        'envio-minimo'
    ),
    'envio-cobertura': respuestaEnvio(
        'Enviamos a todo Lima. Escríbenos tu distrito por WhatsApp y te confirmamos el costo y la hora aproximada.',
        'envio-cobertura'
    ),
    'envio-plazo': respuestaEnvio(
        `Los pedidos se coordinan con ${DELIVERY.anticipacionHoras} horas de anticipación.`,
        'envio-plazo'
    ),
    pedido: {
        texto: `1. Escríbenos por WhatsApp con los cortes y los kilos.\n2. Te confirmamos disponibilidad y total.\n3. Coordina con ${DELIVERY.anticipacionHoras} horas de anticipación.\n\n${ENVIO.detalle}`,
        opciones: [{ etiqueta: '🚚 Envíos', id: 'envios' }, VOLVER],
        whatsapp: hacerPedido,
    },
    res: menuCarne('res'),
    cerdo: menuCarne('cerdo'),
    precios: {
        texto: '¿Precios de qué carne?',
        opciones: [
            { etiqueta: '🥩 Res', id: 'res' },
            { etiqueta: '🐷 Cerdo', id: 'cerdo' },
            VOLVER,
        ],
    },
    horario: {
        texto: `Nuestro horario:\n${HOURS_DISPLAY.map((h) => `• ${h.label}: ${h.value}`).join('\n')}`,
        opciones: [{ etiqueta: '📍 Ubicación', id: 'ubicacion' }, VOLVER],
    },
    ubicacion: {
        texto: `Estamos en ${direccionCompleta()}.`,
        opciones: [{ etiqueta: '🕖 Horario', id: 'horario' }, VOLVER],
        enlace: { etiqueta: 'Ver mapa y cómo llegar', ruta: '/carniceria-en-san-martin-de-porres' },
    },
    pago: {
        texto: `Aceptamos ${FORMAS_DE_PAGO.join(', ')}. El detalle se confirma por WhatsApp.`,
        opciones: [{ etiqueta: '🛒 Cómo pedir', id: 'pedido' }, VOLVER],
    },
    desconocida: {
        texto: 'No entendí tu pregunta. Elige una opción o escríbenos por WhatsApp.',
        opciones: MENU,
        whatsapp: { etiqueta: 'Preguntar por WhatsApp', url: whatsappUrl('Hola, tengo una consulta.') },
    },
};

export function getRespuesta(id: string): Respuesta {
    const [prefijo, tipo, categoria] = id.split(':');
    if (prefijo === 'cat') return listaDeCortes(tipo as TipoCarne, categoria);
    return RESPUESTAS[id] ?? RESPUESTAS.desconocida;
}

/**
 * Palabras que reconoce el texto libre, sin tildes. El orden es la prioridad:
 * «cuánto cuesta el envío» debe responder sobre el envío, no sobre precios.
 */
export const KEYWORDS: [id: string, patron: RegExp][] = [
    ['envio-minimo', /\b(minimo|cuantos kilos|desde cuanto)/],
    ['envio-costo', /(cuesta|cobra|costo|precio|cuanto).*(envio|delivery)|(envio|delivery).*(cuesta|cobra|costo|precio|gratis)/],
    ['envio-cobertura', /\b(distritos?|cobertura|zonas?|llegan)\b/],
    ['envios', /\b(envios?|envian|enviar|delivery|domicilio|reparto|reparten)\b/],
    ['pago', /\b(pago|pagos|pagar|yape|plin|efectivo|tarjeta|transferencia)\b/],
    ['horario', /\b(horario|hora|abren|cierran|atienden|domingos?)\b/],
    ['ubicacion', /\b(ubicacion|ubicados|direccion|donde|local|mapa|caqueta)\b/],
    ['pedido', /\b(pedido|pedir|comprar|ordenar|encargar|whatsapp)\b/],
    ['cat:res:Bistecks', /\b(bistecks?|bistec|bife|lomo fino)\b/],
    ['cat:res:Asados', /\b(asados?|parrilla)\b/],
    ['cat:res:Guisos', /\b(guisos?|estofado)\b/],
    ['cat:res:Sanchochados', /\b(sancochados?|sanchochados?|caldo|sopa)\b/],
    ['cat:res:Carne molida', /\b(molida|molido|hamburguesas?)\b/],
    ['cerdo', /\b(cerdo|chancho|puerco|chuletas?|panceta|bondiola)\b/],
    ['res', /\b(res|vacuno|ternera)\b/],
    ['precios', /\b(precios?|cuesta|cuanto|carnes?|cortes?|productos?)\b/],
    ['saludo', /\b(hola|buenos dias|buenas|saludos)\b/],
];
