'use client';

/**
 * FreeSampleSection — the lower-page free-sample block.
 *
 * The form itself now lives in SampleRequestForm (single step, one submit).
 * This section keeps the sample messaging that Eric's team asked us to hold on
 * to — the "Free Sample" badge, the value copy, the three-step explanation of
 * what happens after you request, and the local-rep language — and pairs it
 * with the same form component that appears in the hero.
 *
 * Both placements post to the same Pardot handler, so a visitor converts from
 * whichever one they reach first.
 *
 * id="contact" is retained: every "Try it Today" CTA on the page scrolls here.
 */

import SampleRequestForm from '@/components/SampleRequestForm';

export default function FreeSampleSection({ categoryName = null }) {
	return (
		<section
			id="contact"
			className="py-20 px-4 md:px-6 bg-gray-50 border-t border-gray-200"
		>
			<div className="max-w-6xl mx-auto">
				<div
					className="bg-white p-8 md:p-12 overflow-hidden"
					style={{
						boxShadow: '0 4px 20px rgba(0, 166, 81, 0.08)',
						borderTop: '3px solid rgba(10, 71, 139, 0.5)',
						borderRight: '3px solid rgba(10, 71, 139, 0.5)',
						borderBottom: '3px solid #00a651',
						borderLeft: '3px solid #00a651',
					}}
				>
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
						{/* Left: value copy — sample messaging retained */}
						<div>
							<span className="inline-block bg-[#00a651]/10 text-[#00a651] text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-5">
								Free Sample
							</span>
							<h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#0a478b] leading-tight tracking-tight mb-4">
								Try {categoryName ? `Tetric® for ${categoryName}` : 'the Tetric® Line'} free in your practice
							</h2>
							<p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
								Request a free sample and a local Ivoclar representative will reach
								out to coordinate your sample delivery — no commitment, no purchase
								required.
							</p>
							<ol className="space-y-5">
								{[
									{ n: '1', t: 'Choose your sample', d: 'Pick the Tetric composite you want to try.' },
									{ n: '2', t: 'Your rep reaches out', d: 'A local Ivoclar representative will contact you to coordinate.' },
									{ n: '3', t: 'Sample delivered', d: 'Try the material in your practice, questions answered.' },
								].map((s) => (
									<li key={s.n} className="flex gap-4 items-start">
										<span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#0a478b] text-white font-bold flex items-center justify-center text-sm">
											{s.n}
										</span>
										<div>
											<p className="font-semibold text-[#0a478b]">{s.t}</p>
											<p className="text-gray-600 text-sm leading-relaxed">{s.d}</p>
										</div>
									</li>
								))}
							</ol>
						</div>

						{/* Right: the single-step form */}
						<SampleRequestForm
							variant="section"
							idPrefix="sample-section"
							categoryName={categoryName}
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
