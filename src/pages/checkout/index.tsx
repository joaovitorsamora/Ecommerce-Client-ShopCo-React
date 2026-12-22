import { FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, BadgeCheck, CreditCard, Landmark, LockKeyhole, MapPin, PackageCheck, QrCode, RotateCcw, ShieldCheck, ShoppingBag, Truck, UserRound } from 'lucide-react';
import { DefaultPage } from '../../components/DefaultPage';
import { AuthForm } from '../../components/AuthForm';
import { RootState } from '../../app/store';
import { CartItem, limparCarrinho } from '../../features/counter/counterSlice';

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const deliveryOptions = [
  { id: 'padrao', label: 'Entrega padrão', detail: '3 a 5 dias úteis', price: 5 },
  { id: 'expressa', label: 'Entrega expressa', detail: '1 a 2 dias úteis', price: 24.9 },
  { id: 'retirada', label: 'Retirada demonstrativa', detail: 'Pronto em 1 dia útil', price: 0 },
] as const;
const paymentOptions = [
  { id: 'pix', label: 'Pix', detail: '5% de desconto demonstrativo', icon: QrCode },
  { id: 'cartao', label: 'Cartão demonstrativo', detail: 'Sem cobrança e sem salvar dados', icon: CreditCard },
  { id: 'boleto', label: 'Boleto demonstrativo', detail: 'Compensação simulada em 1 dia útil', icon: Landmark },
] as const;
type DeliveryId = typeof deliveryOptions[number]['id'];
type PaymentId = typeof paymentOptions[number]['id'];
interface CompletedOrder {
  id: string;
  items: CartItem[];
  total: number;
  paymentLabel: string;
  deliveryLabel: string;
  deliveryDetail: string;
}
const onlyDigits = (value: string) => value.replace(/\D/g, '');
const formatCep = (value: string) => {
  const digits = onlyDigits(value).slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
};
const formatPhone = (value: string) => {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};
const inputClass = 'min-h-[3.25rem] w-full rounded border border-ink/20 bg-white px-4 py-3 text-ink placeholder:text-ink/40';
const labelClass = 'mb-2 block font-semibold';

export const CheckoutPage = () => {
  const { items, total: subtotal } = useSelector((state: RootState) => state.counter);
  const dispatch = useDispatch();
  const [authenticated, setAuthenticated] = useState(() => Boolean(localStorage.getItem('token')));
  const [deliveryId, setDeliveryId] = useState<DeliveryId>('padrao');
  const [paymentId, setPaymentId] = useState<PaymentId>('pix');
  const [cep, setCep] = useState('');
  const [phone, setPhone] = useState('');
  const [coupon, setCoupon] = useState('');
  const [couponMessage, setCouponMessage] = useState('');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);
  const delivery = deliveryOptions.find(option => option.id === deliveryId) || deliveryOptions[0];
  const payment = paymentOptions.find(option => option.id === paymentId) || paymentOptions[0];
  const totals = useMemo(() => {
    const demonstrativeDiscount = subtotal * 0.2;
    const afterDiscount = subtotal - demonstrativeDiscount;
    const pixDiscount = paymentId === 'pix' ? afterDiscount * 0.05 : 0;
    return {
      demonstrativeDiscount,
      pixDiscount,
      total: Math.max(0, afterDiscount - pixDiscount + delivery.price),
    };
  }, [delivery.price, paymentId, subtotal]);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const applyCoupon = () => {
    const normalized = coupon.trim().toUpperCase();
    if (!normalized) {
      setCouponMessage('Digite um cupom ou siga com o desconto demonstrativo já aplicado.');
    } else if (normalized === 'VESTE20') {
      setCouponMessage('Cupom VESTE20 reconhecido. Os 20% já estão no resumo, sem desconto duplicado.');
    } else {
      setCouponMessage('Cupom não reconhecido nesta versão demonstrativa. Os 20% automáticos continuam aplicados.');
    }
  };

  const finishOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const suffix = Math.floor(1000 + Math.random() * 9000);
    setCompletedOrder({
      id: `VESTE-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${suffix}`,
      items: items.map(item => ({ ...item })),
      total: totals.total,
      paymentLabel: payment.label,
      deliveryLabel: delivery.label,
      deliveryDetail: delivery.detail,
    });
    dispatch(limparCarrinho());
  };

  if (completedOrder) {
    return (
      <DefaultPage>
        <section className="shell py-10 sm:py-16">
          <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/10 sm:p-10">
            <span className="grid size-16 place-items-center rounded-full bg-ink text-white"><PackageCheck aria-hidden="true" className="size-8" /></span>
            <p className="mt-7 text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink/50">Pedido demonstrativo registrado</p>
            <h2 className="mt-2 font-display text-[clamp(2.6rem,7vw,4.8rem)] font-bold leading-none">Compra finalizada por aqui.</h2>
            <p className="mt-5 leading-7 text-ink/70">Número do pedido <strong className="text-ink">{completedOrder.id}</strong>. Nenhum pagamento real foi processado nesta versão demonstrativa e nenhum dado de cartão foi salvo ou enviado.</p>
            <dl className="mt-8 grid gap-4 rounded bg-bone p-5 sm:grid-cols-3">
              <div><dt className="text-sm text-ink/55">Pagamento</dt><dd className="mt-1 font-bold">{completedOrder.paymentLabel}</dd></div>
              <div><dt className="text-sm text-ink/55">Entrega</dt><dd className="mt-1 font-bold">{completedOrder.deliveryLabel}</dd><dd className="text-sm text-ink/60">{completedOrder.deliveryDetail}</dd></div>
              <div><dt className="text-sm text-ink/55">Total demonstrativo</dt><dd className="mt-1 text-xl font-extrabold">{money.format(completedOrder.total)}</dd></div>
            </dl>
            <h3 className="mt-8 font-display text-3xl font-bold">Itens do pedido</h3>
            <ul className="mt-4 grid gap-3">
              {completedOrder.items.map(item => (
                <li key={item.id} className="flex items-center gap-4 border-b border-ink/10 pb-3">
                  <img src={item.image} alt={item.name} className="h-16 w-14 shrink-0 bg-bone object-cover" />
                  <span className="min-w-0 flex-1"><span className="block font-bold leading-snug">{item.name}</span><span className="text-sm text-ink/55">Quantidade {item.quantity}</span></span>
                  <strong>{money.format(item.price * item.quantity)}</strong>
                </li>
              ))}
            </ul>
            <Link to="/category/casual" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 py-3 font-bold text-white transition hover:bg-ink/80">Continuar comprando</Link>
          </div>
        </section>
      </DefaultPage>
    );
  }

  if (!items.length) {
    return (
      <DefaultPage>
        <section className="shell py-10 sm:py-16">
          <div className="mx-auto max-w-2xl border border-dashed border-ink/25 bg-white p-8 text-center sm:p-12">
            <ShoppingBag aria-hidden="true" className="mx-auto size-12" />
            <h2 className="mt-5 font-display text-5xl font-bold leading-none">Seu carrinho está vazio.</h2>
            <p className="mx-auto mt-4 max-w-md leading-7 text-ink/65">Adicione uma peça antes de finalizar a compra. O checkout libera quando houver itens no carrinho.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/category/casual" className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 py-3 font-bold text-white">Voltar para a loja</Link>
              <Link to="/cart" className="inline-flex min-h-12 items-center rounded-full border border-ink px-6 py-3 font-bold">Ver carrinho</Link>
            </div>
          </div>
        </section>
      </DefaultPage>
    );
  }

  return (
    <DefaultPage>
      <section className="shell py-8 sm:py-12">
        <Link to="/cart" className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink/65 hover:text-ink"><ArrowLeft aria-hidden="true" className="size-5" /> Voltar ao carrinho</Link>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-6">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink/50">Checkout seguro demonstrativo</p>
            <h2 className="mt-2 font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.92]">Finalizar compra</h2>
          </div>
          <p className="flex items-center gap-2 font-semibold text-ink/65"><LockKeyhole aria-hidden="true" className="size-5" /> {itemCount} item(ns) no pedido</p>
        </div>
        <ol className="mt-7 grid grid-cols-2 gap-2 text-sm font-bold sm:grid-cols-5" aria-label="Etapas do checkout">
          {['Carrinho', 'Identificação', 'Entrega', 'Pagamento', 'Revisão'].map((step, index) => (
            <li key={step} aria-current={index === 1 && !authenticated ? 'step' : undefined} className={`flex min-h-11 items-center gap-2 rounded-full px-3 py-2 ${index === 0 || authenticated ? 'bg-ink text-white' : 'bg-white text-ink/60 ring-1 ring-ink/10'}`}>
              <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-white/15 text-xs">{index + 1}</span>{step}
            </li>
          ))}
        </ol>

        {!authenticated ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <section aria-labelledby="checkout-login-titulo" className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/10 sm:p-9">
              <span className="grid size-14 place-items-center rounded-full bg-bone"><UserRound aria-hidden="true" className="size-7" /></span>
              <h3 id="checkout-login-titulo" className="mt-6 font-display text-4xl font-bold leading-none">Entre para finalizar sua compra.</h3>
              <p className="mt-4 leading-7 text-ink/70">Só pode fazer checkout quem tem conta e está logado. Entre ou crie sua conta aqui mesmo. Seu carrinho fica guardado e o formulário de entrega e pagamento libera logo depois, sem você perder as peças escolhidas.</p>
              <ul className="mt-6 grid gap-3 font-medium text-ink/75">
                <li className="flex gap-3"><BadgeCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-green-700" /> Pedido ligado à sua conta VESTE</li>
                <li className="flex gap-3"><ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-green-700" /> Compra protegida nesta experiência demonstrativa</li>
                <li className="flex gap-3"><RotateCcw aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-green-700" /> Troca e devolução sinalizadas no resumo</li>
              </ul>
              <div className="mt-8 border-t border-ink/10 pt-8">
                <AuthForm heading="Entrar ou criar conta" onAuthenticated={() => setAuthenticated(true)} />
              </div>
            </section>
            <OrderSummary items={items} subtotal={subtotal} discount={totals.demonstrativeDiscount} pixDiscount={0} deliveryPrice={delivery.price} total={subtotal - totals.demonstrativeDiscount + delivery.price} />
          </div>
        ) : (
          <form onSubmit={finishOrder} className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="grid gap-6">
              <section aria-labelledby="dados-comprador" className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/10 sm:p-8">
                <div className="flex items-center gap-3"><UserRound aria-hidden="true" className="size-6" /><h3 id="dados-comprador" className="font-display text-4xl font-bold leading-none">Seus dados</h3></div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2"><label htmlFor="checkout-nome" className={labelClass}>Nome completo</label><input id="checkout-nome" name="name" autoComplete="name" required placeholder="Seu nome" className={inputClass} /></div>
                  <div><label htmlFor="checkout-email" className={labelClass}>E-mail</label><input id="checkout-email" name="email" type="email" autoComplete="email" required placeholder="voce@exemplo.com" className={inputClass} /></div>
                  <div><label htmlFor="checkout-telefone" className={labelClass}>Telefone com DDD</label><input id="checkout-telefone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required value={phone} onChange={event => setPhone(formatPhone(event.target.value))} placeholder="(31) 99999-9999" className={inputClass} /></div>
                  <div><label htmlFor="checkout-cpf" className={labelClass}>CPF demonstrativo, opcional</label><input id="checkout-cpf" name="cpf" autoComplete="off" inputMode="numeric" placeholder="Somente se quiser preencher" aria-describedby="cpf-ajuda" className={inputClass} /><p id="cpf-ajuda" className="mt-2 text-sm leading-6 text-ink/55">Campo opcional desta demonstração. Não envie documento real.</p></div>
                </div>
              </section>

              <section aria-labelledby="endereco-entrega" className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/10 sm:p-8">
                <div className="flex items-center gap-3"><MapPin aria-hidden="true" className="size-6" /><h3 id="endereco-entrega" className="font-display text-4xl font-bold leading-none">Endereço de entrega</h3></div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div><label htmlFor="checkout-cep" className={labelClass}>CEP</label><input id="checkout-cep" name="postalCode" autoComplete="postal-code" inputMode="numeric" required pattern="[0-9]{5}-[0-9]{3}" title="Use o formato 00000-000" value={cep} onChange={event => setCep(formatCep(event.target.value))} placeholder="35180-510" className={inputClass} /></div>
                  <div className="sm:col-span-2"><label htmlFor="checkout-rua" className={labelClass}>Rua ou avenida</label><input id="checkout-rua" name="street" autoComplete="street-address" required placeholder="Nome da rua" className={inputClass} /></div>
                  <div><label htmlFor="checkout-numero" className={labelClass}>Número</label><input id="checkout-numero" name="number" autoComplete="off" required placeholder="123" className={inputClass} /></div>
                  <div><label htmlFor="checkout-complemento" className={labelClass}>Complemento, opcional</label><input id="checkout-complemento" name="complement" autoComplete="address-line2" placeholder="Apartamento, bloco ou referência" className={inputClass} /></div>
                  <div><label htmlFor="checkout-bairro" className={labelClass}>Bairro</label><input id="checkout-bairro" name="district" autoComplete="address-level3" required placeholder="Seu bairro" className={inputClass} /></div>
                  <div><label htmlFor="checkout-cidade" className={labelClass}>Cidade</label><input id="checkout-cidade" name="city" autoComplete="address-level2" required placeholder="Sua cidade" className={inputClass} /></div>
                  <div><label htmlFor="checkout-uf" className={labelClass}>UF</label><select id="checkout-uf" name="state" autoComplete="address-level1" required defaultValue="" className={inputClass}><option value="" disabled>Selecione</option>{['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map(uf => <option key={uf} value={uf}>{uf}</option>)}</select></div>
                </div>
                <fieldset className="mt-7">
                  <legend className="flex items-center gap-2 font-bold"><Truck aria-hidden="true" className="size-5" /> Forma de entrega</legend>
                  <div className="mt-4 grid gap-3">
                    {deliveryOptions.map(option => (
                      <label key={option.id} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded border p-4 transition ${deliveryId === option.id ? 'border-ink bg-bone' : 'border-ink/15 bg-white hover:border-ink/40'}`}>
                        <input type="radio" name="delivery" value={option.id} checked={deliveryId === option.id} onChange={() => setDeliveryId(option.id)} className="size-5 accent-black" />
                        <span className="min-w-0 flex-1"><span className="block font-bold">{option.label}</span><span className="text-sm text-ink/60">{option.detail}</span></span>
                        <strong>{option.price ? money.format(option.price) : 'Grátis'}</strong>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </section>

              <section aria-labelledby="pagamento-checkout" className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/10 sm:p-8">
                <div className="flex items-center gap-3"><LockKeyhole aria-hidden="true" className="size-6" /><h3 id="pagamento-checkout" className="font-display text-4xl font-bold leading-none">Pagamento</h3></div>
                <p id="pagamento-aviso" className="mt-4 rounded bg-bone px-4 py-3 text-sm font-medium leading-6 text-ink/70">Checkout demonstrativo. Nenhum pagamento real é processado, nenhum dado de cartão é salvo ou enviado para a API.</p>
                <fieldset className="mt-6" aria-describedby="pagamento-aviso">
                  <legend className="font-bold">Escolha como pagar</legend>
                  <div className="mt-4 grid gap-3">
                    {paymentOptions.map(option => {
                      const Icon = option.icon;
                      return (
                        <label key={option.id} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded border p-4 transition ${paymentId === option.id ? 'border-ink bg-bone' : 'border-ink/15 bg-white hover:border-ink/40'}`}>
                          <input type="radio" name="payment" value={option.id} checked={paymentId === option.id} onChange={() => setPaymentId(option.id)} className="size-5 accent-black" />
                          <Icon aria-hidden="true" className="size-6 shrink-0" />
                          <span className="min-w-0"><span className="block font-bold">{option.label}</span><span className="text-sm text-ink/60">{option.detail}</span></span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {paymentId === 'pix' && <p role="status" className="mt-5 rounded bg-green-50 px-4 py-3 font-medium leading-6 text-green-900">Pix demonstrativo selecionado. O desconto de 5% já entrou no resumo. Em uma loja real, o código Pix apareceria depois da confirmação do pedido.</p>}
                {paymentId === 'boleto' && <p role="status" className="mt-5 rounded bg-bone px-4 py-3 font-medium leading-6 text-ink/75">Boleto demonstrativo selecionado. Em uma loja real, o boleto seria gerado depois da confirmação do pedido.</p>}
                {paymentId === 'cartao' && (
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2"><label htmlFor="cartao-nome" className={labelClass}>Nome impresso demonstrativo</label><input id="cartao-nome" autoComplete="off" placeholder="Não use dados reais" className={inputClass} /></div>
                    <div className="sm:col-span-2"><label htmlFor="cartao-numero" className={labelClass}>Número demonstrativo</label><input id="cartao-numero" autoComplete="off" inputMode="numeric" placeholder="0000 0000 0000 0000" aria-describedby="cartao-ajuda" className={inputClass} /><p id="cartao-ajuda" className="mt-2 text-sm leading-6 text-ink/55">Use apenas números fictícios. Este campo não é enviado nem salvo.</p></div>
                    <div><label htmlFor="cartao-validade" className={labelClass}>Validade demonstrativa</label><input id="cartao-validade" autoComplete="off" inputMode="numeric" placeholder="MM/AA" className={inputClass} /></div>
                    <div><label htmlFor="cartao-codigo" className={labelClass}>Código demonstrativo</label><input id="cartao-codigo" autoComplete="off" inputMode="numeric" placeholder="000" className={inputClass} /></div>
                  </div>
                )}
                <div className="mt-7 border-t border-ink/10 pt-6">
                  <label htmlFor="checkout-cupom" className={labelClass}>Cupom, opcional</label>
                  <div className="flex flex-col gap-2 min-[420px]:flex-row">
                    <input id="checkout-cupom" value={coupon} onChange={event => setCoupon(event.target.value)} placeholder="VESTE20" aria-describedby="cupom-mensagem" className={`${inputClass} min-w-0 flex-1`} />
                    <button type="button" onClick={applyCoupon} className="min-h-[3.25rem] shrink-0 rounded-full border border-ink px-6 font-bold transition hover:bg-ink hover:text-white">Aplicar cupom</button>
                  </div>
                  <p id="cupom-mensagem" role="status" className="mt-3 text-sm leading-6 text-ink/65">{couponMessage || 'O desconto demonstrativo de 20% já está aplicado. Cupom não duplica esse desconto.'}</p>
                </div>
              </section>
            </div>

            <div className="grid gap-5 lg:sticky lg:top-32">
              <OrderSummary items={items} subtotal={subtotal} discount={totals.demonstrativeDiscount} pixDiscount={totals.pixDiscount} deliveryPrice={delivery.price} total={totals.total} />
              <section aria-labelledby="revisao-pedido" className="rounded-[2rem] bg-ink p-6 text-white sm:p-7">
                <h3 id="revisao-pedido" className="font-display text-4xl font-bold leading-none">Revisão</h3>
                <p className="mt-4 leading-7 text-white/75">Confira dados, endereço, entrega e pagamento. Ao finalizar, o pedido demonstrativo é registrado nesta tela e o carrinho é limpo.</p>
                <button type="submit" className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold uppercase tracking-[0.08em] text-ink transition hover:bg-sand">
                  <LockKeyhole aria-hidden="true" className="size-5" /> Finalizar compra
                </button>
                <p className="mt-4 text-center text-sm leading-6 text-white/65">Total demonstrativo de {money.format(totals.total)} em {payment.label.toLowerCase()}.</p>
              </section>
            </div>
          </form>
        )}
      </section>
    </DefaultPage>
  );
};

interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  discount: number;
  pixDiscount: number;
  deliveryPrice: number;
  total: number;
}
const OrderSummary = ({ items, subtotal, discount, pixDiscount, deliveryPrice, total }: OrderSummaryProps) => (
  <aside aria-labelledby="resumo-checkout" className="h-fit rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/10 sm:p-7">
    <h3 id="resumo-checkout" className="font-display text-4xl font-bold leading-none">Resumo do pedido</h3>
    <ul className="mt-6 grid gap-4">
      {items.map(item => (
        <li key={item.id} className="flex items-center gap-3">
          <img src={item.image} alt={item.name} className="h-20 w-16 shrink-0 bg-bone object-cover" />
          <span className="min-w-0 flex-1"><span className="block font-bold leading-snug">{item.name}</span><span className="mt-1 block text-sm text-ink/55">Quantidade {item.quantity}</span></span>
          <strong className="shrink-0">{money.format(item.price * item.quantity)}</strong>
        </li>
      ))}
    </ul>
    <dl className="mt-7 grid gap-3 border-t border-ink/10 pt-6">
      <div className="flex justify-between gap-4"><dt className="text-ink/60">Subtotal</dt><dd className="font-bold">{money.format(subtotal)}</dd></div>
      <div className="flex justify-between gap-4"><dt className="text-ink/60">Desconto demonstrativo de 20%</dt><dd className="font-bold text-green-800">-{money.format(discount)}</dd></div>
      {pixDiscount > 0 && <div className="flex justify-between gap-4"><dt className="text-ink/60">Desconto Pix de 5%</dt><dd className="font-bold text-green-800">-{money.format(pixDiscount)}</dd></div>}
      <div className="flex justify-between gap-4"><dt className="text-ink/60">Frete</dt><dd className="font-bold">{deliveryPrice ? money.format(deliveryPrice) : 'Grátis'}</dd></div>
      <div className="flex justify-between gap-4 border-t border-ink/15 pt-5 text-xl"><dt>Total</dt><dd className="font-extrabold">{money.format(total)}</dd></div>
    </dl>
    <ul className="mt-7 grid gap-3 border-t border-ink/10 pt-6 text-sm font-medium leading-6 text-ink/70">
      <li className="flex gap-3"><ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-green-700" /> Compra protegida nesta experiência demonstrativa</li>
      <li className="flex gap-3"><RotateCcw aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-green-700" /> Troca e devolução em até 30 dias em uma operação real</li>
      <li className="flex gap-3"><Truck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-green-700" /> Prazo confirmado na forma de entrega escolhida</li>
    </ul>
  </aside>
);
