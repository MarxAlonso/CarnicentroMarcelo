import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from 'react-icons/fa';
import { GiCow, GiPig, GiMeat } from 'react-icons/gi';
import { MdPhone, MdLocationOn } from 'react-icons/md';
import { whatsappPedidoUrl, ALIAS, direccionCompleta, mapaUrl } from '@/lib/site';
//MdEmail, MdLocationOn
export const Footer = () => {
    return (
        <footer className="bg-surface-warm pb-6">
            <div className="mantel mb-12" aria-hidden="true" />
            <div className="mx-auto w-full max-w-site px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Logo y descripción */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            {/* Imagen del logo */}
                            <Image
                                src="/logo2-carnicentromarcelo.png"
                                alt="Carnicentro Marcelo"
                                width={240}
                                height={96}
                                loading="lazy"
                                className="h-16 w-auto rounded-xl object-contain shadow-lg"
                            />
                        </div>
                        <p className="text-ink-muted">Carnicería en Caquetá, San Martín de Porres (Lima, Perú). También conocida como {ALIAS.join(", ")}. Carne de res y cerdo fresca, con precio por kilo publicado.</p>
                    </div>

                    {/* Enlaces rápidos */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-brand-ink">Enlaces Rápidos</h2>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/carne-de-res" className="text-ink-muted hover:text-brand-ink transition-colors flex items-center gap-2">
                                    <GiMeat className="text-brand-ink" /> Carne de Res
                                </Link>
                            </li>
                            <li>
                                <Link href="/carne-de-cerdo" className="text-ink-muted hover:text-brand-ink transition-colors flex items-center gap-2">
                                    <GiPig className="text-brand-ink" /> Carne de Cerdo
                                </Link>
                            </li>
                            <li>
                                <Link href="/nosotros" className="text-ink-muted hover:text-brand-ink transition-colors flex items-center gap-2">
                                    <GiCow className="text-brand-ink" /> Nosotros
                                </Link>
                            </li>
                            <li>
                                <Link href="/contacto" className="text-ink-muted hover:text-brand-ink transition-colors flex items-center gap-2">
                                    <GiPig className="text-brand-ink" /> Contacto
                                </Link>
                            </li>
                            <li>
                                <Link href="/carniceria-en-san-martin-de-porres" className="text-ink-muted hover:text-brand-ink transition-colors flex items-center gap-2">
                                    <MdLocationOn className="text-brand-ink" /> Cómo llegar
                                </Link>
                            </li>
                            <li>
                                <Link href="/calculadora-de-parrilla" className="text-ink-muted hover:text-brand-ink transition-colors flex items-center gap-2">
                                    <GiMeat className="text-brand-ink" /> Calculadora de parrilla
                                </Link>
                            </li>
                            <li>
                                <Link href="/glosario-de-cortes" className="text-ink-muted hover:text-brand-ink transition-colors flex items-center gap-2">
                                    <GiCow className="text-brand-ink" /> Cortes y equivalencias
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Horario */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-brand-ink">Horario de Atención</h2>
                        <ul className="space-y-2 text-ink-muted">
                            <li>Lunes - Viernes: 7:00 AM - 2:00 PM</li>
                            <li>Sábados: 7:00 AM - 2:30 PM</li>
                            <li>Domingos: 6:00 AM - 2:30 PM</li>
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-brand-ink">Contacto</h2>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-ink-muted">
                                <MdPhone className="text-brand-ink" />
                                <a href="tel:+51984620910" className="hover:text-brand-ink transition-colors">+51 984620910</a>
                            </li>
                            {/*<li className="flex items-center gap-2 text-ink-muted">
                                <MdEmail className="text-brand-ink" />
                                <a href="mailto:contacto@carnicentro.com" className="hover:text-brand-ink transition-colors">contacto@carnicentro.com</a>
                            </li>*/}
                            <li className="flex items-start gap-2 text-ink-muted">
                                <MdLocationOn className="mt-1 shrink-0 text-brand-ink" />
                                <a href={mapaUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-brand-ink transition-colors">
                                    {direccionCompleta()}
                                </a>
                            </li>
                            <li className="mt-4">
                                <a href={whatsappPedidoUrl("Hola, quiero hacer un pedido.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-brand text-white px-4 py-2 rounded-lg hover:bg-brand-deep transition-colors">
                                    <FaWhatsapp className="text-xl" />
                                    Pedidos por WhatsApp
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-line">
                    <p className="text-center text-ink-muted">
                        © {new Date().getFullYear()} Desarrollado por Marx Chipana - Todos los derechos reservados
                    </p>
                    <p className="mt-2 text-center text-sm">
                        <Link href="/politica-de-privacidad" className="text-ink-muted underline-offset-2 hover:text-brand-ink hover:underline">
                            Política de privacidad
                        </Link>
                    </p>
                </div>
            </div>
        </footer>
    );
};