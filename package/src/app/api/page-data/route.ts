import { NextResponse } from "next/server";

const avatarList = [
    {
        image: "/images/avatar/avatar_1.jpg",
        title: "Dr. Sarah Johnson"
    },
    {
        image: "/images/avatar/avatar_2.jpg",
        title: "Dr. Olivia Miller"
    },
    {
        image: "/images/avatar/avatar_3.jpg",
        title: "Dr. Sophia Roberts"
    },
    {
        image: "/images/avatar/avatar_4.jpg",
        title: "Dr. Isabella Clark"
    },
];

const statsFactData = {
    number: '01',
    name: "Stats & facts",
    heading: "Innovative pharmaceutical solutions you can trust.",
    description: "When selecting a pharmaceutical partner, it's essential to consider our research excellence, regulatory compliance, and the specific therapeutic needs of your patients.",
    scoreData: [
        {
            number: 40,
            numberValue: 'K',
            scoreDescp: "Patients who have benefited from our medications"
        },
        {
            number: 238,
            scoreDescp: "Healthcare professionals partnering with us"
        },
        {
            number: 3,
            numberValue: 'M',
            scoreDescp: "Research hours dedicated to drug development"
        },
    ]
};

const servicesData = {
    number: '03',
    name: "Services",
    heading: "What we do",
    description: "A showcase of our pharmaceutical innovations—exploring breakthrough research, successful drug developments, and transformative healthcare solutions.",
    data: [
        {
            id: 1,
            image: "https://plus.unsplash.com/premium_photo-1668605109201-2dcf7a001215?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cGhhcm1hY2V1dGljYWx8ZW58MHx8MHx8fDA%3D",
            heading: "Drug Discovery",
            descp: "Advanced research and development of novel therapeutic compounds using cutting-edge technology and rigorous testing protocols."
        },
        {
            id: 2,
            image: "https://plus.unsplash.com/premium_photo-1661374914839-a84dc1314c86?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGhhcm1hY2V1dGljYWx8ZW58MHx8MHx8fDA%3D",
            heading: "Clinical Trials",
            descp: "Comprehensive clinical research programs ensuring safety and efficacy of pharmaceutical products through all phases of development."
        },
        {
            id: 3,
            image: "https://plus.unsplash.com/premium_photo-1663936756535-6c29f2dc04a4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGhhcm1hfGVufDB8fDB8fHww",
            heading: "Regulatory Affairs",
            descp: "Expert guidance through complex regulatory pathways, ensuring compliance with FDA and international pharmaceutical standards."
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGhhcm1hfGVufDB8fDB8fHww",
            heading: "Manufacturing & Quality",
            descp: "State-of-the-art pharmaceutical manufacturing with stringent quality control measures meeting GMP standards."
        },
    ]
};

const testimonialData = {
    data_1: {
        preTitle: "Hear from them",
        title: "Their pharmaceutical solutions exceeded our expectations. The drug efficacy was remarkable!",
        author: "Dr. Albert Flores",
        company: "MedCenter Hospital"
    },
    data_2: {
        preTitle: "Hear from them",
        title: "From research to market, they delivered outstanding pharmaceutical products. Highly recommend their expertise!",
        author: "Dr. Robert Fox",
        company: "Global Health Institute"
    },
    data_3: {
        preTitle: "Hear from them",
        title: "Exceptional drug development process with incredible patient outcomes. Highly recommend!",
        author: "Dr. Jenny Wilson",
        company: "City Medical Center"
    },
};

const teamData = {
    number: '06',
    data: [
        {
            image: "https://t3.ftcdn.net/jpg/05/85/85/10/360_F_585851080_bl0NqsZWOfoNFBS58Uka2D6BjJidRSo2.jpg",
            name: "Dr. Aarav Sharma",
            position: "Chief Scientific Officer",
            socialLinks: [
                {
                    icon: "/images/socialIcon/twitter.svg",
                    link: "https://twitter.com"
                },
                {
                    icon: "/images/socialIcon/Be.svg",
                    link: "https://www.behance.net/"
                },
                {
                    icon: "/images/socialIcon/linkedin.svg",
                    link: "https://linkedin.com"
                }
            ]
        },
        {
            image: "https://media.istockphoto.com/id/177373093/photo/indian-male-doctor.jpg?s=612x612&w=0&k=20&c=5FkfKdCYERkAg65cQtdqeO_D0JMv6vrEdPw3mX1Lkfg=",
            name: "Dr. Isha Mehta",
            position: "Head of Drug Development",
            socialLinks: [
                {
                    icon: "/images/socialIcon/twitter.svg",
                    link: "https://twitter.com"
                },
                {
                    icon: "/images/socialIcon/Be.svg",
                    link: "https://www.behance.net/"
                },
                {
                    icon: "/images/socialIcon/linkedin.svg",
                    link: "https://linkedin.com"
                }
            ]
        },
        {
            image: "https://t4.ftcdn.net/jpg/07/07/89/33/360_F_707893394_5DEhlBjWOmse1nyu0rC9T7ZRvsAFDkYC.jpg",
            name: "Dr. Kabir Nair",
            position: "Clinical Research Director",
            socialLinks: [
                {
                    icon: "/images/socialIcon/twitter.svg",
                    link: "https://twitter.com"
                },
                {
                    icon: "/images/socialIcon/Be.svg",
                    link: "https://www.behance.net/"
                },
                {
                    icon: "/images/socialIcon/linkedin.svg",
                    link: "https://linkedin.com"
                }
            ]
        },
        {
            image: "https://t4.ftcdn.net/jpg/02/57/48/67/360_F_257486764_GnnrHRNIBV93mAwR0aiNkS0x5UjDfIcl.jpg",
            name: "Dr. Ananya Rao",
            position: "Regulatory Affairs Manager",
            socialLinks: [
                {
                    icon: "/images/socialIcon/twitter.svg",
                    link: "https://twitter.com"
                },
                {
                    icon: "/images/socialIcon/Be.svg",
                    link: "https://www.behance.net/"
                },
                {
                    icon: "/images/socialIcon/linkedin.svg",
                    link: "https://linkedin.com"
                }
            ]
        },
    ]
};

const pricingData = {
    data: [
        {
            planName: "Basic Research",
            planPrice: "$25,000",
            planDescp: "Ideal for initial drug discovery and preclinical research studies.",
            planIncludes: ["Preliminary compound screening","Basic toxicology studies","Initial efficacy testing","Research documentation and reports"]
        },
        {
            planName: "Advanced Development",
            tag: "Most popular",
            planPrice: "$150,000",
            cancelPrice: "$200,000",
            planDescp: "Perfect for companies needing comprehensive drug development services.",
            planIncludes: ["Everything in Basic Research","Phase I clinical trial design","Regulatory submission support","Advanced pharmacokinetic studies"]
        },
        {
            planName: "Full Pipeline",
            planPrice: "$500,000",
            planDescp: "Best suited for pharmaceutical companies wanting complete drug development solutions.",
            planIncludes: ["Everything in Advanced Development","Phase II & III clinical trials","FDA approval assistance","Manufacturing scale-up support"]
        },
    ],
    partnerLogo: [
        { light: "/images/home/pricing/partner-1.svg", dark: "/images/home/pricing/partner-dark-1.svg" },
        { light: "/images/home/pricing/partner-2.svg", dark: "/images/home/pricing/partner-dark-2.svg" },
        { light: "/images/home/pricing/partner-3.svg", dark: "/images/home/pricing/partner-dark-3.svg" },
        { light: "/images/home/pricing/partner-4.svg", dark: "/images/home/pricing/partner-dark-4.svg" },
        { light: "/images/home/pricing/partner-5.svg", dark: "/images/home/pricing/partner-dark-5.svg" },
      ],
};

const faqData = {
    data: [
        {
            faq_que: "What pharmaceutical services does your company offer?",
            faq_ans: 'We offer comprehensive pharmaceutical services including drug discovery, clinical trials, regulatory affairs, and manufacturing. Our expertise covers the entire drug development lifecycle from research to market.'
        },
        {
            faq_que: "How long does drug development typically take?",
            faq_ans: 'Drug development timelines vary depending on the complexity and therapeutic area, typically ranging from 8-15 years. We work efficiently to accelerate timelines while maintaining the highest safety and quality standards.'
        },
        {
            faq_que: "Do you handle regulatory submissions and FDA approvals?",
            faq_ans: 'Yes, our regulatory affairs team provides comprehensive support for FDA submissions, international regulatory approvals, and ongoing compliance management throughout the product lifecycle.'
        },
        {
            faq_que: "What’s the cost of a project?",
            faq_ans: 'Yes, we provide post-launch support to ensure smooth implementation and offer ongoing maintenance packages for clients needing regular updates or technical assistance.'
        },
        {
            faq_que: "Do you provide ongoing support after drug approval?",
            faq_ans: 'Yes, we provide comprehensive post-market support including pharmacovigilance, manufacturing support, regulatory maintenance, and lifecycle management to ensure continued success of your pharmaceutical products.'
        }
    ]
};
const contactData = {
    keypoint:["24/7 Research Support","Global Healthcare Network"],
    managerProfile:{
        image:"/images/avatar/avatar_1.jpg",
        name:"Dr. Courtney Henry",
        position:"Clinical Development Manager"
    }
}

const aboutusStats = [
    {
        number: 45,
        postfix:"+",
        title: 'Presence in global markets',
        descp: "Expanding pharmaceutical reach across international healthcare markets with specialized therapeutic expertise."
    },
    {
        number: 15,
        prefix: "$",
        postfix: "M",
        title: 'In R&D investments',
        descp: "Advancing drug development through strategic research partnerships and innovative pharmaceutical initiatives."
    },
    {
        number: 158,
        postfix: "+",
        title: 'Healthcare partnerships',
        descp: "Building industry leadership through scientific innovation, clinical excellence, and transformative patient outcomes."
    },
]

const servicesSliderData = [
    "Drug Discovery", "Clinical Trials", "Pharmaceutical","Regulatory Affairs","Biotechnology","Quality Control","Research & Development"
]



export const GET = async () => {
    return NextResponse.json({
        avatarList,
        statsFactData,
        servicesData,
        testimonialData,
        teamData,
        pricingData,
        faqData,
        contactData,
        aboutusStats,
        servicesSliderData
    });
};