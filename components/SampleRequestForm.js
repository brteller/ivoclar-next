'use client';

/**
 * SampleRequestForm — single-step free-sample request.
 *
 * REPLACES the two-step "Split Panel, Stepped" flow (Concept E, approved
 * Jul 30). That flow recorded zero conversions between launch and Sep 3 2026:
 * the step-1 "Continue" gate fired but the step-2 native POST — the only point
 * at which a lead was created — was never reached. Nothing between the two
 * steps wrote to Pardot, so every abandonment was silent.
 *
 * The gate is now gone. One form, one screen, one submit. Every field the
 * campaign maps is visible up front and the single native POST creates the
 * lead.
 *
 * SUBMISSION: posts natively (no fetch/API route) to the Pardot form handler
 * for US_ColdStart Tetric Line Campaign_2026:
 *   https://campaign.ivoclar.com/l/794073/2026-07-28/4bk7vl
 * (Eric/Zach's campaign info email, Jul 29 2026.) Works on static deploys.
 * Fields match the agreed mapping: firstname, lastname, email, phone,
 * jobtitle, company (practice name), address, city, state, zip, country,
 * product, privacy, doubleoptin, source (hidden).
 *
 * SUCCESS FLOW: the handler's Success Location is "Referring URL", so before
 * submitting we tag the page URL with ?sample=received (history.replaceState)
 * and send the full referrer (referrerPolicy="no-referrer-when-downgrade").
 * Pardot redirects the visitor back, we detect the param on mount, show the
 * confirmation state and clean the URL.
 *
 * VARIANTS
 *   variant="hero"    compact card for the top-of-page placement. Omits the
 *                     product picker to keep the card short; posts the fixed
 *                     product value "Tetric Line" instead.
 *   variant="section" full-width card for the #contact section, with the
 *                     product picker.
 * Both post identically otherwise. `idPrefix` keeps label/input associations
 * unique when both are on the page at once. `showProductPicker` overrides the
 * per-variant default.
 */

import { useState, useEffect, useRef } from 'react';
import { SITE } from '@/lib/site';

const PARDOT_SAMPLE_FORM_ACTION =
	process.env.NEXT_PUBLIC_PARDOT_SAMPLE_FORM_ACTION ||
	'https://campaign.ivoclar.com/l/794073/2026-07-28/4bk7vl';

const SUCCESS_PARAM = 'sample';
const SUCCESS_VALUE = 'received';

// Product value posted when the picker is hidden (hero variant).
const DEFAULT_PRODUCT_NAME = 'Tetric plus';

const TETRIC_PLUS_SAMPLES = [
	{ id: 'tetric-plus-fill', name: 'Tetric plus Fill', image: '/images/products/tetric-plus-fill.jpg' },
	{ id: 'tetric-plus-flow', name: 'Tetric plus Flow', image: '/images/products/tetric-plus-flow.jpg' },
];

const TETRIC_LINE_SAMPLES = [
	{
		id: 'tetric-prime',
		name: 'Tetric Prime',
		image:
			'https://www.ivoclar.com/GLOBAL%20-%20MEDIA/Products/Composite/Tetric%20Line/88855/image-thumb__88855__blog_detail/Tetric-Prime-A3_1920x1220px.76c37b3f.jpg',
	},
	{
		id: 'tetric-evoflow',
		name: 'Tetric EvoFlow',
		image:
			'https://www.ivoclar.com/GLOBAL%20-%20MEDIA/Products/Composite/Tetric%20Line/88849/image-thumb__88849__blog_detail/Tetric-EvoFlow_1920x1220px.a60c890b.jpg',
	},
	{
		id: 'tetric-powerflow',
		name: 'Tetric PowerFlow',
		image:
			'https://www.ivoclar.com/GLOBAL%20-%20MEDIA/Products/Composite/Tetric%20Line/88853/image-thumb__88853__blog_detail/Tetric-PowerFlow_1920x1220px.e7385b30.jpg',
	},
	{
		id: 'tetric-powerfill',
		name: 'Tetric PowerFill',
		image:
			'https://www.ivoclar.com/GLOBAL%20-%20MEDIA/Products/Composite/Tetric%20Line/88851/image-thumb__88851__blog_detail/Tetric-PowerFill-ivA_1920x1220px.04996eab.jpg',
	},
];

// Tetric plus first; the Tetric Line samples stay available where the site keeps the line.
export const SAMPLE_PRODUCTS = SITE.keepTetricLine
	? [...TETRIC_PLUS_SAMPLES, ...TETRIC_LINE_SAMPLES]
	: TETRIC_PLUS_SAMPLES;

const STATE_PROVINCE_OPTIONS = [
	'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
	'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
	'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
	'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
	'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
	'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Vermont', 'Virginia',
	'Washington', 'West Virginia', 'Wisconsin', 'Wyoming', 'Alberta', 'British Columbia', 'Manitoba',
	'New Brunswick', 'Newfoundland and Labrador', 'Northwest Territories', 'Nova Scotia', 'Nunavut',
	'Ontario', 'Prince Edward Island', 'Quebec', 'Saskatchewan', 'Yukon',
];

const COUNTRY_OPTIONS = ['United States', 'Canada'];

// iv_Function_c values — same codes as the original demo form.
const JOB_TITLE_OPTIONS = [
	{ value: '01', label: 'Dentist' },
	{ value: '07', label: 'Denturist' },
	{ value: '03', label: 'Hygienist' },
	{ value: '11', label: 'Office Manager' },
	{ value: '14', label: 'Student' },
	{ value: '02', label: 'Technician' },
];

const EMPTY_FORM = {
	product: '',
	firstname: '',
	lastname: '',
	email: '',
	phone: '',
	jobtitle: '',
	company: '',
	address: '',
	city: '',
	state: '',
	zip: '',
	country: '',
	privacy: false,
	doubleoptin: false,
	// Hidden attribution field for the Salesforce sample campaign
	// (agreed name: "source"). Populated per domain at runtime.
	source: '',
};

export default function SampleRequestForm({
	variant = 'section',
	idPrefix = 'sample',
	categoryName = null,
	className = '',
	showProductPicker,
}) {
	const isHero = variant === 'hero';
	const hasPicker = showProductPicker ?? !isHero;

	const [form, setForm] = useState(EMPTY_FORM);
	const [submitted, setSubmitted] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [errorNotice, setErrorNotice] = useState(null);
	const rootRef = useRef(null);

	useEffect(() => {
		setForm((prev) => ({ ...prev, source: window.location.hostname }));

		// Returning from Pardot: both Success and Error Location are "Referring
		// URL", which we tagged with ?sample=received before submitting. On
		// error, Pardot appends the submitted fields plus errors=true to the
		// query — strip it all from the URL either way.
		const params = new URLSearchParams(window.location.search);
		const returnedSuccess = params.get(SUCCESS_PARAM) === SUCCESS_VALUE;
		const returnedError = params.get('errors') === 'true';
		if (returnedSuccess || returnedError) {
			window.history.replaceState(null, '', window.location.pathname);
			if (returnedError) {
				setErrorNotice(
					'Something went wrong submitting your request — please check your details and try again.',
				);
			} else {
				setSubmitted(true);
			}
		}
	}, []);

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
	};

	const selectedProduct = SAMPLE_PRODUCTS.find((p) => p.id === form.product);
	const productName = hasPicker ? selectedProduct?.name || '' : DEFAULT_PRODUCT_NAME;
	const canSubmit = hasPicker ? Boolean(form.product) : true;
	const step = (n) => (hasPicker ? n : n - 1);

	// Native submit straight to the Pardot form handler — do NOT preventDefault.
	// Tag the current URL first so Pardot's "Referring URL" success redirect
	// brings the visitor back with ?sample=received.
	const handleNativeSubmit = () => {
		setSubmitting(true);
		const url = new URL(window.location.href);
		url.searchParams.set(SUCCESS_PARAM, SUCCESS_VALUE);
		window.history.replaceState(null, '', url.toString());
	};

	const inputClass = isHero
		? 'w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0a478b]/20 focus:border-[#0a478b] bg-white text-sm text-gray-900 placeholder:text-gray-500'
		: 'w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0a478b]/20 focus:border-[#0a478b] bg-white text-sm text-gray-900 placeholder:text-gray-500';

	const fid = (name) => `${idPrefix}-${name}`;

	if (submitted) {
		return (
			<div
				ref={rootRef}
				className={`rounded-xl border border-gray-200 bg-white ${isHero ? 'p-6' : 'p-6 md:p-8'} ${className}`}
			>
				<div className="text-center py-10">
					<div className="w-14 h-14 rounded-full bg-[#00a651]/10 text-[#00a651] flex items-center justify-center mx-auto mb-4 text-2xl">
						✓
					</div>
					<h3 className="text-lg font-bold text-[#0a478b] mb-2">Sample request received</h3>
					<p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
						A local Ivoclar representative will reach out to coordinate delivery of
						your {selectedProduct?.name || 'Tetric'} sample.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div
			ref={rootRef}
			className={`rounded-xl border border-gray-200 bg-white ${isHero ? 'p-5 sm:p-6' : 'p-6 md:p-8 bg-gray-50'} ${className}`}
		>
			<div className="mb-4">
				<span className="inline-block bg-[#00a651]/10 text-[#00a651] text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-full mb-2.5">
					Free Sample
				</span>
				<h3 className={`font-bold text-[#0a478b] leading-snug ${isHero ? 'text-lg' : 'text-xl'}`}>
					Request your free Tetric® plus sample
				</h3>
				<p className="text-gray-600 text-xs leading-relaxed mt-1.5">
					No commitment, no purchase required. A local Ivoclar representative will
					reach out to coordinate delivery.
				</p>
			</div>

			{errorNotice && (
				<p className="text-sm text-red-600 mb-4" role="alert">
					{errorNotice}
				</p>
			)}

			<form
				method="POST"
				action={PARDOT_SAMPLE_FORM_ACTION}
				referrerPolicy="no-referrer-when-downgrade"
				onSubmit={handleNativeSubmit}
				className="space-y-3.5"
			>
				{/* Readable product name → Pardot Form Value 1 */}
				<input type="hidden" name="product" value={productName} />
				{/* Hidden attribution for the Salesforce campaign. Sent under BOTH
				    names: "source" (agreed with Zach) and "hidden field" (external
				    name in Eric's mapping → Pardot Form Value 2). Whichever is
				    mapped picks it up; the other is ignored. */}
				<input type="hidden" name="source" value={form.source} />
				<input type="hidden" name="hidden field" value={form.source} />
				{/* Opt In Double is in the Pardot mapping — always post a value */}
				<input type="hidden" name="doubleoptin" value={form.doubleoptin ? 'true' : 'false'} />

				{/* Product selection (section variant only) */}
				{hasPicker && (
				<fieldset>
					<legend className="text-xs font-semibold text-[#0a478b] mb-2">
						1. Choose your sample <span className="text-gray-400 font-normal">(required)</span>
					</legend>
					<div className="grid grid-cols-2 gap-2">
						{SAMPLE_PRODUCTS.map((p) => {
							const selected = form.product === p.id;
							return (
								<button
									key={p.id}
									type="button"
									onClick={() => setForm((prev) => ({ ...prev, product: p.id }))}
									aria-pressed={selected}
									className={`flex items-center gap-2 rounded-lg border-2 bg-white px-2 py-1.5 text-left transition-all ${
										selected
											? 'border-[#00a651] shadow-[0_0_0_3px_rgba(0,166,81,0.15)]'
											: 'border-gray-200 hover:border-[#0a478b]/40'
									}`}
								>
									<span className="h-8 w-8 rounded-md bg-gray-50 overflow-hidden flex-shrink-0">
										{/* eslint-disable-next-line @next/next/no-img-element */}
										<img src={p.image} alt="" className="h-full w-full object-cover" />
									</span>
									<span className="min-w-0 flex-1 text-[11px] font-semibold text-[#0a478b] leading-tight">
										{p.name}
									</span>
								</button>
							);
						})}
					</div>
				</fieldset>
				)}

				{/* Contact */}
				<fieldset className="space-y-3">
					<legend className="text-xs font-semibold text-[#0a478b] mb-2">{step(2)}. Your details</legend>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						<input id={fid('firstname')} type="text" name="firstname" autoComplete="given-name" placeholder="First name *" required value={form.firstname} onChange={handleChange} className={inputClass} />
						<input id={fid('lastname')} type="text" name="lastname" autoComplete="family-name" placeholder="Last name *" required value={form.lastname} onChange={handleChange} className={inputClass} />
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						<input id={fid('email')} type="email" name="email" autoComplete="email" placeholder="Email *" required value={form.email} onChange={handleChange} className={inputClass} />
						<input id={fid('phone')} type="tel" name="phone" autoComplete="tel" placeholder="Phone *" required value={form.phone} onChange={handleChange} className={inputClass} />
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						<select id={fid('jobtitle')} name="jobtitle" required value={form.jobtitle} onChange={handleChange} className={inputClass}>
							<option value="">Your role *</option>
							{JOB_TITLE_OPTIONS.map((opt) => (
								<option key={opt.value} value={opt.value}>{opt.label}</option>
							))}
						</select>
						<input id={fid('company')} type="text" name="company" autoComplete="organization" placeholder="Practice name *" required value={form.company} onChange={handleChange} className={inputClass} />
					</div>
				</fieldset>

				{/* Shipping */}
				<fieldset className="space-y-3">
					<legend className="text-xs font-semibold text-[#0a478b] mb-2">{step(3)}. Where to send it</legend>
					<input id={fid('address')} type="text" name="address" autoComplete="street-address" placeholder="Address *" required value={form.address} onChange={handleChange} className={inputClass} />
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						<input id={fid('city')} type="text" name="city" autoComplete="address-level2" placeholder="City *" required value={form.city} onChange={handleChange} className={inputClass} />
						<select id={fid('state')} name="state" required value={form.state} onChange={handleChange} className={inputClass}>
							<option value="">State / Province *</option>
							{STATE_PROVINCE_OPTIONS.map((v) => (
								<option key={v} value={v}>{v}</option>
							))}
						</select>
						<input id={fid('zip')} type="text" name="zip" autoComplete="postal-code" placeholder="Post code *" required value={form.zip} onChange={handleChange} className={inputClass} />
						<select id={fid('country')} name="country" required value={form.country} onChange={handleChange} className={inputClass}>
							<option value="">Country *</option>
							{COUNTRY_OPTIONS.map((v) => (
								<option key={v} value={v}>{v}</option>
							))}
						</select>
					</div>
				</fieldset>

				{/* Consent */}
				<label className="flex items-start gap-2.5 cursor-pointer">
					<input type="checkbox" name="privacy" value="true" checked={form.privacy} onChange={handleChange} required className="mt-0.5 rounded border-gray-300 text-[#0a478b] focus:ring-[#0a478b]" />
					<span className="text-[11px] text-gray-600 leading-relaxed">
						I&apos;ve read and understood the{' '}
						<a href="https://www.ivoclar.com/en_us/legal/general-terms-of-use" target="_blank" rel="noopener noreferrer" className="text-[#0a478b] hover:underline">
							General Terms of Use
						</a>.
					</span>
				</label>
				<label className="flex items-start gap-2.5 cursor-pointer">
					{/* No name attr — posts via the hidden doubleoptin input above */}
					<input type="checkbox" checked={form.doubleoptin} onChange={(e) => setForm((prev) => ({ ...prev, doubleoptin: e.target.checked }))} className="mt-0.5 rounded border-gray-300 text-[#0a478b] focus:ring-[#0a478b]" />
					<span className="text-[11px] text-gray-600 leading-relaxed">
						I would like to receive newsletters from Ivoclar and agree to the{' '}
						<a href="https://www.ivoclar.com/en_us/legal/marketing-consent" target="_blank" rel="noopener noreferrer" className="text-[#0a478b] hover:underline">
							Marketing Terms of use
						</a>.
					</span>
				</label>

				<button
					type="submit"
					disabled={submitting || !canSubmit}
					className="w-full bg-[#00a651] hover:bg-[#008c44] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold px-6 py-3.5 rounded-lg transition-colors text-base"
				>
					{submitting ? 'Submitting…' : canSubmit ? 'Get my free sample' : 'Select a sample to continue'}
				</button>
				<p className="text-[11px] text-gray-500 text-center leading-relaxed">
					A local Ivoclar representative will reach out to coordinate delivery of your sample.
				</p>
			</form>
		</div>
	);
}
