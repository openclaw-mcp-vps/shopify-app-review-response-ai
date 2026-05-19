export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Shopify App Developers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Turn Negative Reviews Into{" "}
          <span className="text-[#58a6ff]">5-Star Opportunities</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ReviewReply AI monitors your Shopify app reviews and generates personalized, empathetic responses to negative feedback — so you can approve and post in seconds.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Free Trial — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 7-day trial. Cancel anytime.</p>

        {/* Social proof strip */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl bg-[#161b22] p-6">
          <div>
            <p className="text-2xl font-bold text-white">2 min</p>
            <p className="text-sm text-[#8b949e] mt-1">Average response time</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">+0.4★</p>
            <p className="text-sm text-[#8b949e] mt-1">Avg rating lift in 30 days</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">94%</p>
            <p className="text-sm text-[#8b949e] mt-1">Responses approved as-is</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">How It Works</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Connect Your App", desc: "Link your Shopify Partner account in one click. We start monitoring reviews instantly." },
            { step: "2", title: "AI Drafts a Reply", desc: "GPT-4 reads the review context and crafts a personalized, on-brand response." },
            { step: "3", title: "Approve & Post", desc: "Review the draft, edit if needed, and post directly to the Shopify App Store." }
          ].map((item) => (
            <div key={item.step} className="bg-[#161b22] border border-[#21262d] rounded-xl p-5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#58a6ff] text-[#0d1117] font-bold text-sm mb-3">{item.step}</span>
              <h3 className="font-semibold text-white mb-1">{item.title}</h3>
              <p className="text-sm text-[#8b949e]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · billed monthly</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited app reviews monitored",
              "AI-generated responses (GPT-4)",
              "One-click approve & post",
              "Edit before publishing",
              "Email alerts for new reviews",
              "Shopify Partner API integration"
            ].map((feat) => (
              <li key={feat} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {feat}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">7-day free trial. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Does this post responses automatically?",
              a: "No. Every AI-generated response goes through your approval queue first. You can edit or discard before anything is posted publicly."
            },
            {
              q: "Which Shopify reviews does it cover?",
              a: "It monitors all public reviews on your apps listed in the Shopify App Store via the Partner API. It focuses on 1–3 star reviews by default."
            },
            {
              q: "Can I cancel my subscription?",
              a: "Yes, cancel anytime from your billing portal. You keep access until the end of your billing period with no questions asked."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} ReviewReply AI. All rights reserved.
      </footer>
    </main>
  );
}
