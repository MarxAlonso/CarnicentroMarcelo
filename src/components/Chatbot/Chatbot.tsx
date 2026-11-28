"use client";

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import type { Message, Opcion } from './types/chatbot.types';
import { INITIAL_MESSAGE, MENU, getRespuesta } from './constants/chatbot.constants';
import { detectarIntencion } from './utils/chatbot.utils';

const Chatbot = () => {
    const [messages, setMessages] = useState<Message[]>([{ text: INITIAL_MESSAGE, isBot: true }]);
    const [opciones, setOpciones] = useState<Opcion[]>(MENU);
    const [userInput, setUserInput] = useState('');
    const [showChat, setShowChat] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, showChat]);

    const responder = (pregunta: string, id: string) => {
        const respuesta = getRespuesta(id);
        setMessages(prev => [
            ...prev,
            { text: pregunta, isBot: false },
            {
                text: respuesta.texto,
                isBot: true,
                whatsapp: respuesta.whatsapp,
                enlace: respuesta.enlace
            }
        ]);
        setOpciones(respuesta.opciones);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const pregunta = userInput.trim();
        if (!pregunta) return;

        responder(pregunta, detectarIntencion(pregunta));
        setUserInput('');
    };

    const toggleChat = () => setShowChat(prev => !prev);

    return (
        <div className="fixed bottom-4 right-4 z-50">
      {/* Botón del chatbot */}
      <button 
        type="button"
        onClick={toggleChat}
        aria-label={showChat ? 'Cerrar el asistente' : 'Abrir el asistente'}
        aria-expanded={showChat}
        className="bg-brand hover:bg-brand-deep text-white rounded-full p-4 shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105"
      >
        {showChat ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>
      
      {/* Ventana del chatbot */}
      {showChat && (
        <div className="absolute bottom-16 right-0 w-[calc(100vw-2rem)] sm:w-96 bg-surface rounded-lg shadow-xl border border-brand flex flex-col transition-all duration-300 animate-fadeIn">
          {/* Encabezado */}
          <div className="bg-gradient-to-r from-brand to-brand-deep text-white p-4 rounded-t-lg flex justify-between items-center">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <h3 className="font-medium">Asistente de Carnicentro Marcelo</h3>
            </div>
            <button type="button" onClick={toggleChat} aria-label="Cerrar" className="text-white hover:text-cream/80 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Mensajes */}
          <div className="max-h-[min(26rem,calc(100dvh-14rem))] flex-1 overflow-y-auto bg-surface-2 p-4" aria-live="polite">
            {messages.map((message, index) => (
              <div 
                key={index} 
                className={`mb-3 flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                {message.isBot && (
                  <div className="h-8 w-8 rounded-full bg-brand-deep flex items-center justify-center text-white mr-2 flex-shrink-0">
                    <span className="text-xs font-bold">CM</span>
                  </div>
                )}
                <div 
                  className={`p-3 rounded-lg max-w-[80%] shadow-sm ${
                    message.isBot 
                      ? 'bg-surface border border-brand/20 text-ink rounded-bl-none' 
                      : 'bg-gradient-to-r from-brand to-brand-deep text-white rounded-br-none'
                  }`}
                >
                  <p className="whitespace-pre-line text-sm leading-relaxed">{message.text}</p>
                  {message.whatsapp && (
                    <a
                      href={message.whatsapp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-3 py-2 text-sm font-bold text-[#06280f] transition-colors hover:bg-[#3be37a]"
                    >
                      <FaWhatsapp className="shrink-0 text-lg" aria-hidden="true" />
                      {message.whatsapp.etiqueta}
                    </a>
                  )}
                  {message.enlace && (
                    <Link
                      href={message.enlace.ruta}
                      onClick={toggleChat}
                      className="mt-2 block text-sm font-semibold text-brand-ink underline underline-offset-4"
                    >
                      {message.enlace.etiqueta}
                    </Link>
                  )}
                </div>
                {!message.isBot && (
                  <div className="ml-2 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-deep text-white">
                    <span className="text-xs font-bold">TÚ</span>
                  </div>
                )}
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              {opciones.map((opcion) => (
                <button
                  type="button"
                  key={opcion.id}
                  onClick={() => responder(opcion.etiqueta, opcion.id)}
                  className="rounded-full border border-brand bg-surface px-3 py-1.5 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand hover:text-white"
                >
                  {opcion.etiqueta}
                </button>
              ))}
            </div>
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-brand/20 p-3 flex bg-surface rounded-b-lg">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              aria-label="Escribe tu pregunta"
              placeholder="Escribe tu pregunta..."
              className="min-w-0 flex-1 text-ink border border-brand/30 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand bg-surface-2"
            />
            <button
              type="submit"
              aria-label="Enviar"
              className="bg-gradient-to-r from-brand to-brand-deep hover:from-brand-deep hover:to-brand text-white px-4 py-2 rounded-r-lg transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </div>
    );
};

export default Chatbot;