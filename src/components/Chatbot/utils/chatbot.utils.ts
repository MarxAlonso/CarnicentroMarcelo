import { KEYWORDS } from '../constants/chatbot.constants';

/** Respuesta del árbol que corresponde a lo que el visitante escribió. */
export const detectarIntencion = (texto: string): string => {
    const limpio = texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    return KEYWORDS.find(([, patron]) => patron.test(limpio))?.[0] ?? 'desconocida';
};
