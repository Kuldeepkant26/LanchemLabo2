"use client";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer>
            <div className="bg-secondary">
                <div className="container py-12 md:py-20 xl:py-28">
                    {/* Top CTA */}
                    <div className="rounded-2xl bg-white/5 backdrop-blur-sm p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div>
                            <p className="text-white/60 text-sm uppercase tracking-wide">Get in touch</p>
                            <h3 className="text-white text-2xl md:text-3xl font-semibold mt-1">
                                Advancing pharma with compliant, validated digital solutions.
                            </h3>
                        </div>
                        <a
                            href="/#contact"
                            className="inline-flex items-center rounded-full bg-primary text-secondary px-5 py-3 text-sm md:text-base font-medium hover:opacity-90 transition"
                        >
                            Contact us
                        </a>
                    </div>

                    {/* Main */}
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-10">
                        {/* Brand */}
                                    <div className="col-span-1">
                                        <div className="text-white text-2xl md:text-3xl font-bold tracking-tight">
                                            Lanchem Labo
                                        </div>
                            <p className="text-white/70 text-base mt-4 max-w-sm">
                                We partner with biopharma and life sciences to build secure, GxP‑ready platforms—patient‑centric,
                                scalable, and audit‑ready under 21 CFR Part 11, GMP, GLP, and GCP.
                            </p>
                            <ul className="mt-6 flex flex-wrap items-center gap-4">
                                <li>
                                    <a href="#" className="text-white/80 hover:text-primary text-sm md:text-base transition">
                                        LinkedIn
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-white/80 hover:text-primary text-sm md:text-base transition">
                                        X (Twitter)
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-white/80 hover:text-primary text-sm md:text-base transition">
                                        Behance
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Solutions */}
                        <div>
                            <h6 className="text-white/80 text-sm uppercase tracking-wider mb-3">Solutions</h6>
                            <ul className="flex flex-col gap-2">
                                <li><a href="#solutions" className="text-white hover:text-primary text-base transition">LIMS & ELN</a></li>
                                <li><a href="#solutions" className="text-white hover:text-primary text-base transition">ePRO / eCOA</a></li>
                                <li><a href="#solutions" className="text-white hover:text-primary text-base transition">PV & Safety</a></li>
                                <li><a href="#solutions" className="text-white hover:text-primary text-base transition">Quality Management</a></li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h6 className="text-white/80 text-sm uppercase tracking-wider mb-3">Company</h6>
                            <ul className="flex flex-col gap-2">
                                <li><a href="/" className="text-white hover:text-primary text-base transition">Home</a></li>
                                <li><a href="/#services" className="text-white hover:text-primary text-base transition">Services</a></li>
                                <li><a href="/#contact" className="text-white hover:text-primary text-base transition">Contact</a></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h6 className="text-white/80 text-sm uppercase tracking-wider mb-3">Contact</h6>
                            <ul className="flex flex-col gap-2">
                                <li>
                                    <a href="mailto:info@lanchepharma.com" className="text-white hover:text-primary text-base transition">
                                        info@lanchepharma.com
                                    </a>
                                </li>
                                <li>
                                    <a href="tel:+14155550199" className="text-white hover:text-primary text-base transition">
                                        +1 (415) 555‑0199
                                    </a>
                                </li>
                                <li>
                                    <span className="text-white/80 text-base">San Francisco, CA</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <p className="text-white/60 text-sm">© {year} LanchePharma. All rights reserved.</p>
                        <div className="flex items-center gap-4 text-white/60 text-sm">
                            <span>GxP</span>
                            <span className="opacity-30">•</span>
                            <span>21 CFR Part 11</span>
                            <span className="opacity-30">•</span>
                            <span>GDPR</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}