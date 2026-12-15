import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, Minus, Plus, ShoppingCart, Trash2, X} from 'lucide-react';
import {
  STORE_PRODUCTS,
  StoreProduct,
  TIENDA_BG_SRC,
  TIENDA_WORDMARK_SRC,
} from '../data/portfolioData';

interface CartEntry {
  product: StoreProduct;
  quantity: number;
}

const formatCOP = (value: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);

export default function StoreSection() {
  const [isStoreOpen, setIsStoreOpen] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [orderCopied, setOrderCopied] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const addToCart = (product: StoreProduct) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.product.id === product.id);
      if (existing) {
        return prev.map((e) =>
          e.product.id === product.id ? {...e, quantity: e.quantity + 1} : e,
        );
      }
      return [...prev, {product, quantity: 1}];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) =>
          e.product.id === productId ? {...e, quantity: e.quantity + delta} : e,
        )
        .filter((e) => e.quantity > 0),
    );
  };

  const handleCopyOrder = async () => {
    if (cart.length === 0) return;
    const lines = cart.map(
      (c) => `• ${c.quantity}x ${c.product.name} (${formatCOP(c.product.price * c.quantity)})`,
    );
    const summary = `Hola Aura, quiero pedir estas piezas de tu Tienda:\n${lines.join('\n')}\nTotal: ${formatCOP(totalAmount)}`;
    try {
      await navigator.clipboard.writeText(summary);
      setOrderCopied(true);
      window.setTimeout(() => setOrderCopied(false), 2600);
    } catch {
      setOrderCopied(true);
      window.setTimeout(() => setOrderCopied(false), 2600);
    }
  };

  return (
    <section
      id="tienda"
      aria-label="Tienda Aura"
      className="relative overflow-hidden min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex items-center justify-center"
    >
      {/* Full-bleed flat-lay merch photograph from the PDF */}
      <img
        src={TIENDA_BG_SRC}
        alt="Camiseta Aura, llaveros ilustrados y cuaderno de bocetos sobre mesa de madera"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center select-none"
      />
      {/* High-key daylight veil matching slice_3.png contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/45 to-white/55"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-16 text-center">
        <h2 className="sr-only">Tienda Aura</h2>
        <img
          src={TIENDA_WORDMARK_SRC}
          alt="TIENDA"
          referrerPolicy="no-referrer"
          className="w-full max-w-[300px] sm:max-w-[480px] lg:max-w-[600px] h-auto object-contain select-none drop-shadow-[0_2px_10px_rgba(255,255,255,0.45)]"
        />

        <p className="font-tech scanline-fill mt-5 sm:mt-6 max-w-[38ch] sm:max-w-none text-sm sm:text-xl lg:text-2xl tracking-[0.06em] text-[#242424] text-balance">
          PIEZAS GRÁFICAS, PRINTS Y OBJETOS ILUSTRADOS CON IDENTIDAD PROPIA
        </p>

        {/* Crisp white shopping cart CTA matching PDF */}
        <button
          type="button"
          onClick={() => setIsStoreOpen(true)}
          aria-label="Abrir catálogo de la tienda"
          className="group relative mt-8 sm:mt-10 flex h-16 w-20 sm:h-20 sm:w-24 cursor-pointer items-center justify-center rounded-2xl bg-black/15 hover:bg-black/30 backdrop-blur-[2px] transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <ShoppingCart
            className="h-11 w-11 sm:h-14 sm:w-14 text-white stroke-[2.2] drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#E84E8A] px-1.5 text-xs font-bold text-white tabular-nums shadow-md">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Store Catalog & Mini-Cart Modal */}
      <AnimatePresence>
        {isStoreOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            role="dialog"
            aria-modal="true"
            aria-label="Catálogo de Tienda Aura"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-sm"
            onClick={() => setIsStoreOpen(false)}
          >
            <motion.div
              initial={{opacity: 0, y: 16, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 16, scale: 0.97}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white text-[#141414] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-black/10 px-6 py-4 sm:px-8">
                <div className="flex items-center gap-3">
                  <img
                    src={TIENDA_WORDMARK_SRC}
                    alt="Tienda Aura"
                    referrerPolicy="no-referrer"
                    className="h-7 w-auto object-contain"
                  />
                  <span className="text-xs font-medium text-neutral-500">
                    Piezas ilustradas y merch oficial
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsStoreOpen(false)}
                  aria-label="Cerrar tienda"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-neutral-100 text-neutral-800 hover:bg-[#E84E8A] hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Products Grid + Cart Summary */}
              <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 overflow-y-auto">
                <div className="lg:col-span-8 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {STORE_PRODUCTS.map((product) => (
                    <div
                      key={product.id}
                      className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-4"
                    >
                      <div>
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white border border-neutral-200 flex items-center justify-center p-2">
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <p className="mt-3 text-xs font-medium text-[#E84E8A]">
                          {product.category}
                        </p>
                        <h3 className="mt-0.5 text-base font-bold text-neutral-900">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                          {product.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-neutral-200">
                        <span className="text-sm font-bold text-neutral-900 tabular-nums">
                          {formatCOP(product.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl bg-[#141414] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#E84E8A] transition-colors"
                        >
                          Agregar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary Sidebar */}
                <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-neutral-200 bg-neutral-50 p-6 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide text-neutral-900">
                      Tu selección ({totalItems})
                    </h4>
                    {cart.length === 0 ? (
                      <p className="mt-4 text-xs leading-relaxed text-neutral-500">
                        Aún no has agregado piezas. Selecciona tus favoritas del catálogo para preparar tu pedido.
                      </p>
                    ) : (
                      <ul className="mt-4 space-y-3">
                        {cart.map(({product, quantity}) => (
                          <li
                            key={product.id}
                            className="flex items-center justify-between gap-2 rounded-xl bg-white p-3 border border-neutral-200"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-neutral-900">
                                {product.name}
                              </p>
                              <p className="text-xs text-neutral-500 tabular-nums">
                                {formatCOP(product.price * quantity)}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => updateQty(product.id, -1)}
                                aria-label={`Quitar una unidad de ${product.name}`}
                                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-neutral-100 hover:bg-neutral-200"
                              >
                                {quantity === 1 ? (
                                  <Trash2 className="h-3.5 w-3.5 text-neutral-700" />
                                ) : (
                                  <Minus className="h-3.5 w-3.5 text-neutral-700" />
                                )}
                              </button>
                              <span className="w-5 text-center text-xs font-bold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(product.id, 1)}
                                aria-label={`Agregar una unidad de ${product.name}`}
                                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-neutral-100 hover:bg-neutral-200"
                              >
                                <Plus className="h-3.5 w-3.5 text-neutral-700" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 border-t border-neutral-200 pt-4">
                    <div className="flex items-center justify-between text-sm font-bold text-neutral-900">
                      <span>Total estimado</span>
                      <span className="tabular-nums">{formatCOP(totalAmount)}</span>
                    </div>
                    <button
                      type="button"
                      disabled={cart.length === 0}
                      onClick={handleCopyOrder}
                      className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E84E8A] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#d13a75] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {orderCopied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Resumen copiado para Instagram / DM
                        </>
                      ) : (
                        'Copiar resumen de pedido'
                      )}
                    </button>
                  </div>
                </aside>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
