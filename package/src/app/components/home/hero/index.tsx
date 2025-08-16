"use client";

import Image from "next/image";
import { Parallax, ParallaxProvider } from "react-scroll-parallax";

// Image URLs for pharmaceutical/chemical industry
const LabImage = 'https://images.unsplash.com/photo-1576671081837-49000212a370?q=80&w=1596&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
const ManufacturingImg = 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.1';
const QualityControl = 'https://images.squarespace-cdn.com/content/v1/656a9a0ca411263d6a617445/a2e0419c-4a4c-4773-a2ab-cf68c2e43b76/background.jpg';
const ResearchLab = 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=1704&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
const ChemicalPlant = 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.1';
const Laboratory = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.1';
const Production = 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.1';
const Innovation = 'https://images.unsplash.com/photo-1576671081837-49000212a370?q=80&w=2014&auto=format&fit=crop&ixlib=rb-4.0.1';

function HeroSection() {
    return (
        <ParallaxProvider>
            <Parallax speed={-25}>
                <section className="relative flex items-end text-white bg-black h-full min-h-screen">
                    {/* Background Video */}
                    <video
                        className="absolute top-0 left-0 w-full h-full object-cover"
                        loop
                        autoPlay
                        muted
                        playsInline
                    >
                        <source src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4" type="video/mp4" />
                    </video>

                    {/* Overlay to improve text readability */}
                    <div className="absolute inset-0 bg-black/50"></div>

                    {/* Content */}
                    <div className="relative z-10 container text-left">
                        <div className="flex flex-col gap-6 Xxl:pb-20 pb-10">
                            <div className="flex items-start gap-2 md:gap-6">
                                <div className="w-11 h-11 flex-shrink-0 rounded-full overflow-hidden">
                                    <Image
                                        src={LabImage}
                                        alt="Laboratory research"
                                        width={44}
                                        height={44}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <p className="text-white/70 max-w-md">
                                    We develop <span className="text-primary">life-saving</span> pharmaceutical solutions
                                    that improve health outcomes and enhance patient care.
                                </p>
                            </div>
                            <div className="flex flex-col lg:flex-row items-start lg:items-end gap-4">
                                <h1 className="large-heading">LanchePharma</h1>
                                <div>
                                    <div className="bg-primary rounded-full p-1.5 pl-8">
                                        <Image src={"/images/Icon/arrow-icon.svg"} alt="icon" height={52} width={52} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </Parallax>
        </ParallaxProvider>
    );
}

export default HeroSection;
