import { SparklesIcon } from '@heroicons/react/24/outline';
import { ourProgrammes } from '../../data';
import Link from 'next/link';
import React from 'react';

export default function Page() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            {/* Hero Section */}
            <section className="relative flex items-center justify-center py-20 min-h-96 h-full overflow-hidden bg-[url('/images/campus-2.jpeg')] bg-cover bg-center">
                <div className="absolute inset-0 bg-black/70" />
                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto space-y-8 text-center">
                        <div className="inline-flex bg-white/30 items-center gap-2 px-4 py-2 text-sm font-medium transition-colors rounded-full hover:bg-white/40">
                            <SparklesIcon className="size-4 text-white" />
                            <span className="text-white">{/*Our Programmes & Enrichment Programmes*/}our core & enrichment programmes</span>
                        </div>
                        <h1 className="text-4xl font-bold leading-tight text-white font-heading md:text-5xl">
                            Our Programmes
                        </h1>
                        <p className="text-xl text-white/90">
                            Cambridge Education. TechTots Innovation.
                        </p>
                    </div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="py-20 bg-white">
                <div className="max-w-3xl mx-auto text-center space-y-6 px-4">
                    <h2 className="text-4xl font-bold text-gray-900 font-heading md:text-5xl">
                        Our Academic Programmes
                    </h2>
                    <p className="text-xl text-gray-600">
                        At TechTots International School, we combine internationally recognised Cambridge education with technology, creativity and practical learning. From Early Years to Secondary, we develop confident, independent learners equipped with the knowledge, skills and character to succeed in a changing world.
                    </p>
                </div>
            </section>

            {/* Wave Divider */}
            {/*<SingleWaveSvg className="rotate-180 fill-secondary h-32 w-full" />*/}

            {/* Programmes Section */}
            <section className="relative overflow-hidden py-20 pb-32 bg-gradient-to-b ">
                <div className="container px-4 mx-auto">
                    <div className="grid gap-10 md:grid-cols-2">
                        {ourProgrammes.map((prog, idx) => (
                            <div
                                key={idx}
                                className={`relative p-8 flex flex-col gap-6 justify-between overflow-hidden transition-all rounded-xl shadow-lg bg-white border-${prog.color}/10 hover:scale-105`}
                            >
                                <div className="flex flex-col gap-3">
                                    <h2 className="text-2xl font-bold text-primary font-heading">
                                        {prog.title}
                                    </h2>
                                    <p className="text-gray-600 font-medium">Age Group: {prog.ageGroup}</p>

                                    <div>
                                        <span className="block text-sm font-bold text-secondary mb-1">Classes:</span>
                                        <ul className="list-disc list-inside text-sm text-gray-700">
                                            {prog.classes.map((cls, i) => (
                                                <li key={i}>{cls.name}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div>
                                        <span className="block text-sm font-bold text-secondary mb-1">Milestones:</span>
                                        <ul className="list-disc list-inside text-sm text-gray-700">
                                            {prog.milestones.map((ms, i) => (
                                                <li key={i}>{ms}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    {prog.future && (
                                        <div className="text-xs text-yellow-600 font-semibold">
                                            (Planned for future expansion)
                                        </div>
                                    )}
                                </div>

                                <Link href={`/programmes/${prog.slug}`} className={`w-full text-center btn ${prog.colors.buttonColor}`}>
                                    Learn More
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>



            <section className="bg-white py-16">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid gap-8">
                        {[
                            {
                                title: "Pre-Early Years & EY1",
                                age: "Ages 1–4 | Discover, Play and Grow",
                                description: "A safe, nurturing and stimulating environment where children develop communication, independence, confidence and a love for learning.",
                                heading: "Our Classes",
                                items: [
                                    "Sprouts (Ages 1–2): Sensory exploration, movement and early communication.",
                                    "Explorers (Ages 2–3): Purposeful play, language development and social interaction.",
                                    "Discoverers – EY1 (Ages 3–4): Early literacy, numeracy, creativity and independent learning."
                                ],
                                note: "Our approach combines purposeful play, personalised care and hands-on discovery."
                            },
                            {
                                title: "Cambridge Early Years",
                                age: "EY2 & EY3 | Ages 4–5+",
                                description: "Building strong academic, social and emotional foundations through structured learning, exploration and play.",
                                heading: "What Children Learn",
                                items: [
                                    "Communication, Language & Literacy",
                                    "Mathematics",
                                    "Understanding the World",
                                    "Creative Expression",
                                    "Physical Development",
                                    "Personal, Social & Emotional Development"
                                ],
                                note: "The TechTots Advantage: Systematic phonics, early reading and writing, Abacus Brain Gym, French, digital literacy, piano and practical scientific discovery."
                            },
                            {
                                title: "Cambridge Primary",
                                age: "Stages 1–6 | Ages 5–11",
                                description: "A broad and engaging curriculum that develops strong academic foundations, critical thinking, creativity and problem-solving skills.",
                                heading: "Our Subjects",
                                items: [
                                    "English", "Mathematics", "Science",
                                    "Computing", "Digital Literacy",
                                    "Global Perspectives", "Humanities",
                                    "French", "Music", "Art & Design",
                                    "Physical Education", "Wellbeing"
                                ],
                                note: "Our learners benefit from practical learning, personalised academic support and early exposure to emerging technologies."
                            }
                        ].map(programme => (
                            <article key={programme.title}
                                className="rounded-2xl border border-slate-200 bg-[#f1f8fd] p-6 md:p-10">
                                <h2 className="text-3xl font-bold font-heading text-primary">{programme.title}</h2>
                                <p className="mt-2 font-semibold">{programme.age}</p>
                                <p className="mt-4 text-gray-600">{programme.description}</p>
                                <h3 className="mt-6 mb-4 text-xl font-bold">{programme.heading}</h3>
                                <ul className="grid gap-3 md:grid-cols-2">
                                    {programme.items.map(item => (
                                        <li key={item} className="rounded-lg bg-white p-4">{item}</li>
                                    ))}
                                </ul>
                                <p className="mt-6 text-gray-600">{programme.note}</p>
                            </article>
                        ))}
                        <article className="rounded-2xl bg-[#fbf5ef] p-8">
                            <h3 className="text-2xl font-bold text-primary mb-6">TechTots Signature Programmes</h3>
                            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {[
                                    "Artificial Intelligence",
                                    "Robotics & Coding",
                                    "Logic & Reasoning",
                                    "Abacus & Mental Mathematics",
                                    "Spell Pundit – Vocabulary Development",
                                    "Seeds of Scripture"
                                ].map(item => (
                                    <li key={item} className="rounded-xl bg-white p-4">{item}</li>
                                ))}
                            </ul>
                        </article>
                    </div>
                </div>
            </section>

            <section id="lower-secondary"
                className="scroll-mt-32 bg-[#f1f8fd] py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold font-heading text-primary">
                            Cambridge Lower Secondary
                        </h2>
                        <p className="mt-4 text-xl font-semibold">
                            Years 7–9 | Ages 11–14
                        </p>
                        <p className="mt-3 font-semibold text-primary">
                            Admissions open January 2027 | September 2027 entry
                        </p>
                        <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
                            Our Lower Secondary programme combines Cambridge academic excellence with early subject specialisation, technology, research and innovation.
                        </p>
                        <p className="mt-4 max-w-3xl mx-auto text-gray-600">
                            We introduce selected subjects and concepts traditionally taught at IGCSE level earlier, giving learners a stronger foundation for advanced secondary education.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            ["Specialised Sciences", "Biology, Chemistry and Physics from Year 7.", "science"],
                            ["Computer Science", "Programming and computational thinking from Year 7.", "code"],
                            ["Economics", "Early exposure to Economics from Year 8.", "economics"],
                            ["AI & Robotics", "Practical technology and engineering education.", "robot"],
                            ["Pre-IGCSE Pathway", "Progressive academic advancement before Year 10.", "education"],
                            ["Global Exposure", "International competitions and school immersion.", "globe"],
                        ].map(([title, description, kind]) => (
                            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                                <svg viewBox="0 0 24 24" fill="none" stroke="#3283a6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9 mb-5" aria-hidden="true">
                                    {kind === "science" && <path d="M9 2h6M10 2v8L4 20q0 2 2 2h12q2 0 2-2l-6-10V2M7 16h10" />}
                                    {kind === "code" && <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" />}
                                    {kind === "economics" && <path d="M3 21v-5m6 5v-9m6 9v-7m6 7V7M3 12l6-6 5 3 7-7" />}
                                    {kind === "robot" && <><rect x="3" y="7" width="18" height="13" rx="4"/><path d="M12 3v4M8 12v1m8-1v1M9 16h6"/></>}
                                    {kind === "education" && <path d="m2 9 10-5 10 5-10 5-10-5m4 2v7q6 5 12 0v-7m4-2v8" />}
                                    {kind === "globe" && <><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></>}
                                </svg>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                                <p className="text-gray-600 leading-relaxed">{description}</p>
                            </article>
                        ))}
                    </div>

                    <h3 className="text-3xl font-bold text-center mt-16 mb-8">Our Curriculum</h3>
                    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
                        <table className="w-full text-left">
                            <thead className="bg-[#1f3648] text-white">
                                <tr>
                                    <th scope="col" className="p-4">Learning Area</th>
                                    <th scope="col" className="p-4">Subjects</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {[
                                    ["Languages", "English – First Language, French"],
                                    ["Mathematics", "Mathematics, Advanced Mathematics"],
                                    ["Sciences", "Biology, Chemistry, Physics"],
                                    ["Technology", "Computer Science, AI & Robotics, Digital Literacy"],
                                    ["Social Sciences", "Economics, Humanities, Global Perspectives"],
                                    ["Creative Arts", "Art & Design, Music"],
                                    ["Personal Development", "Physical Education, Wellbeing"],
                                ].map(([area, subjects]) => (
                                    <tr key={area}>
                                        <th scope="row" className="p-4 font-semibold">{area}</th>
                                        <td className="p-4 text-gray-600">{subjects}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h3 className="text-3xl font-bold text-center mt-16 mb-8">Our Pre-IGCSE Pathway</h3>
                    <div className="grid gap-6 md:grid-cols-3">
                        {[
                            ["Year 7 – Foundations", "Early exposure to Biology, Chemistry, Physics, Computer Science, programming and robotics."],
                            ["Year 8 – Specialisation", "Introduction to Economics, advanced programming, engineering projects, scientific research and financial literacy."],
                            ["Year 9 – Pre-IGCSE", "Selected IGCSE content, preparation for Additional Mathematics for academically ready learners, independent research and examination preparation."],
                        ].map(([title, description]) => (
                            <article key={title} className="bg-white rounded-xl p-6 shadow-sm">
                                <h4 className="text-xl font-bold text-primary mb-4">{title}</h4>
                                <p className="text-gray-600">{description}</p>
                            </article>
                        ))}
                    </div>

                    <p className="mt-6 text-gray-600 text-center">
                        The three sciences are taught within the Cambridge Lower Secondary Science framework, with increasing depth as learners progress.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mt-10">
                        <Link href="/contact" className="btn btn-primary">Register Your Interest</Link>
                        <Link href="/get-started/schedule-tour" className="btn btn-secondary">Book a School Visit</Link>
                    </div>
                </div>
            </section>

            {/* Enrichment Programmes Section */}
            <section className="py-20 bg-blue">
                <div className="container max-w-7xl mx-auto px-4 text-center">
                    <h1 className="mb-12 text-4xl font-bold text-gray-900 font-heading md:text-5xl">Our Enrichment Programmes</h1>

                    <Link href="/tuition#activities" className="my-5 inline-block font-medium text-primary underline underline-offset-4">
                      See which activities are included and which have an extra fee
                    </Link>

                    <div className="space-y-16">
                        {[
                            {
                                title: 'Creative & Expressive Arts',
                                bg: '#f1f8fd',
                                items: [
                                    'Art & Craft',
                                    'Music Lessons – Piano',
                                    'Music Lessons – Violin',
                                    'Dance & Movement',
                                    'Drama & Storytelling Club'
                                ]
                            },
                            {
                                title: 'Technology & Innovation',
                                bg: 'hsl(29.52deg 63.64% 80.59%)',
                                items: [
                                    'Robotics & Coding Club',
                                    'AI Explorers Club',
                                    'Digital Literacy'
                                ]
                            },
                            {
                                title: 'Sports & Physical Development',
                                bg: '#fbf5ef',
                                items: [
                                    'Mini Tennis',
                                    'Basketball Clinic',
                                    'Football Academy',
                                    'Cycling',
                                    'Swimming Lessons (subject to facility availability)'
                                ]
                            },
                            {
                                title: 'Nature & Sustainability',
                                bg: 'hsl(206.54deg 39.39% 25.88%)',
                                items: [
                                    'Eco-Farm Gardening',
                                    'Mini Golf on Eco Farm'
                                ],
                                textWhite: true
                            },
                            {
                                title: 'Wellbeing & Life Skills',
                                bg: '#f0f1f2',
                                items: [
                                    'Mindfulness & Yoga',
                                    'Etiquette & Social Skills Club',
                                    'Language Club – French',
                                    'Language Club – Dutch'
                                ]
                            }
                        ].map((section, idx) => (
                            <div key={idx} className={`relative p-8 rounded-xl shadow-md`} style={{ backgroundColor: section.bg }}>
                                <h3 className={`text-2xl md:text-3xl font-semibold mb-6 ${section.textWhite ? 'text-white' : 'text-gray-800'} flex justify-center`}>{section.title}</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                    {section.items.map(item => (
                                        <div
                                            key={item}
                                            className={`p-4 bg-white ${section.textWhite ? 'text-black' : ''} rounded-xl shadow transition duration-300 ease-in-out transform hover:scale-105 hover:animate-shake hover:cursor-pointer`}
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#f1f8fd] py-16">
                <div className="container mx-auto max-w-6xl px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">What Makes TechTots Different?</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            ["Academic Excellence", "Internationally recognised Cambridge education with a strong emphasis on understanding, application and academic achievement."],
                            ["Technology & Innovation", "Hands-on learning in artificial intelligence, robotics, programming, computing and engineering."],
                            ["Early Subject Specialisation", "Progressive introduction of specialised sciences, Computer Science, Economics and advanced mathematical concepts."],
                            ["Personalised Learning", "Small class sizes, individual attention and continuous academic progress monitoring."],
                            ["Entrepreneurship & Leadership", "Financial literacy, enterprise, communication, leadership and practical life skills."],
                            ["International Exposure", "Global competitions, international school immersion programmes, educational travel and cultural experiences."]
                        ].map(([title, description]) => (
                            <article key={title} className="rounded-xl bg-white p-6 text-left shadow-sm">
                                <h3 className="text-xl font-bold text-primary mb-3">{title}</h3>
                                <p className="text-gray-600">{description}</p>
                            </article>
                        ))}
                    </div>

                    <h2 className="mt-16 mb-4 text-3xl font-bold font-heading">Our Academic Pathway</h2>
                    <p className="mb-8 text-gray-600">From early childhood to university preparation, our educational pathway is designed to support every stage of your child's development.</p>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            ["Pre-Early Years & EY1", "Ages 1–4"],
                            ["Cambridge Early Years", "EY2–EY3"],
                            ["Cambridge Primary", "Stages 1–6"],
                            ["Cambridge Lower Secondary", "Years 7–9 | September 2027"],
                            ["Cambridge IGCSE", "Years 10–11 | Future progression"],
                            ["Cambridge International AS & A Levels", "Years 12–13 | Future progression"]
                        ].map(([title, detail]) => (
                            <article key={title} className="rounded-xl bg-white p-6 shadow-sm">
                                <h3 className="font-bold text-primary">{title}</h3>
                                <p className="mt-2 text-gray-600">{detail}</p>
                            </article>
                        ))}
                    </div>

                    <h2 className="mt-16 mb-4 text-3xl font-bold">Begin Your Child&apos;s Journey</h2>
                    <p className="mb-8 text-gray-600">Give your child an education that combines academic excellence, technological innovation and real-world skills.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/application" className="btn btn-primary">Apply for Admission</Link>
                        <Link href="/get-started/schedule-tour" className="btn btn-secondary">Book a School Visit</Link>
                    </div>
                </div>
            </section>
            </main>
    );
}
