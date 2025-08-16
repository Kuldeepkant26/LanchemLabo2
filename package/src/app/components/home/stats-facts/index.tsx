
"use client";
import Image from "next/image";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";

function StatsFacts() {
    const [statsFactData, setStatsFactData] = useState<any>(null);
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.5,
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/page-data')
                if (!res.ok) throw new Error('Failed to fetch')
                const data = await res.json()
                if (data) {
                    setStatsFactData(data?.statsFactData)
                }
                else{
                    console.error('No data found for statsFactData')
                }
            } catch (error) {
                console.error('Error fetching services:', error)
            }
        }
        fetchData()
    }, [])


    return (
        <section className="relative bg-white dark:bg-secondary overflow-hidden">
            <div className="relative py-20 md:py-40 z-10">
                <div className="container">
                    <div className="flex flex-col xl:flex xl:flex-row items-start gap-8">
                        <div className="flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl">
                            <span className="bg-primary py-1.5 px-2.5 text-base font-medium rounded-full dark:text-secondary">{statsFactData && statsFactData?.number}</span>
                            <div className="h-px w-16 bg-black/12 dark:bg-white/12" />
                            <p className="section-bedge py-1.5 px-4 rounded-full">{statsFactData && statsFactData?.name}</p>
                        </div>
                        <div className="flex flex-col gap-11">
                            <div className="flex flex-col gap-5 ">
                                <h2 className="max-w-3xl">{statsFactData?.heading}</h2>
                                <p className="max-w-xl text-secondary/70 dark:text-white/70">{statsFactData?.description}</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {statsFactData && statsFactData?.scoreData?.map((value: any, index: any) => {
                                    return (
                                        <div ref={ref} key={index} className="flex flex-col gap-5 pt-4 md:pt-11 border-t border-secondary/12 dark:border-white/12">
                                            <h3 className="text-5xl md:text-6xl Xxl:text-7xl font-bold">
                                                {inView ? <CountUp start={0} end={value.number} duration={3} /> : "0"}
                                                {value.numberValue && <span>{value.numberValue}</span>}
                                                <span>+</span>
                                            </h3>
                                            <p className="text-base text-secondary/70 dark:text-white/70">{value.scoreDescp}</p>
                                        </div>
                                    )
                                })}
                            </div>
                            <div>
                                <button
                                    type="button"
                                    aria-label="Who we are"
                                    className="group flex gap-4 items-center w-fit bg-primary hover:bg-secondary dark:border dark:border-primary dark:hover:border dark:hover:border-white/30 rounded-full transition-all duration-200 ease-in-out"
                                >
                                    <span className="pl-8 text-lg font-bold text-secondary group-hover:text-white group-hover:translate-x-10 transform transition-transform duration-200 ease-in-out">Who we are</span>
                                    <svg className={` py-1 group-hover:-translate-x-36 group-hover:rotate-45 transition-all duration-200 ease-in-out `} width="58" height="58" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g filter="url(#filter0_d_1_873)">
                                            <rect x="3" y="2" width="52" height="52" rx="26" fill="white" />
                                            <path d="M24 23H34M34 23V33M34 23L24 33" stroke="#1F2A2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </g>
                                        <defs>
                                            <filter id="filter0_d_1_873" x="0" y="0" width="58" height="58" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                                <feOffset dy="1" />
                                                <feGaussianBlur stdDeviation="1.5" />
                                                <feComposite in2="hardAlpha" operator="out" />
                                                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
                                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_873" />
                                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_873" result="shape" />
                                            </filter>
                                        </defs>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="absolute -bottom-28 -left-20">
                <Image src={"/images/home/statsfact/pharma-bg.svg"} alt="pharma background" height={590} width={590} className="dark:hidden" />
                <Image src={"/images/home/statsfact/pharma-bg-dark.svg"} alt="pharma background dark" height={590} width={590} className="hidden dark:block" />
            </div>
        </section>
    );
}

export default StatsFacts;
