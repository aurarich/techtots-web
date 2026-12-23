import { SparklesIcon } from "@heroicons/react/24/outline";
import { Metadata } from "next";

const academicYear = "2027/2028";

const tuition = [
    { level: "Crèche / Preparatory Year", term: 950, annual: 2850 },
    { level: "Cambridge Early Years (EY)", term: 1000, annual: 3000 },
    { level: "Cambridge Lower Primary (1–3)", term: 1100, annual: 3300 },
    { level: "Cambridge Upper Primary (4–6)", term: 1200, annual: 3600 },
    { level: "Cambridge Lower Secondary (7–9)", term: 1400, annual: 4200 },
];

const materials = [
    { level: "Pre-EYS", annual: 3500 },
    { level: "Early Years (EYS)", annual: 4000 },
    { level: "Lower Primary", annual: 5000 },
    { level: "Upper Primary", annual: 5500 },
    { level: "Lower Secondary", annual: 6000 },
];

const meals = [
    { level: "EYS and below", lunch: 3000, breakfast: 2000 },
    { level: "Primary", lunch: 3600, breakfast: 2400 },
    { level: "Lower Secondary", lunch: 4000, breakfast: 2600 },
];

const included = [
    "Mini Golf", "Football", "Lawn Tennis", "Table Tennis",
    "Cycling", "Waterplay", "Sandplay", "Basketball",
    "Piano", "Robotics", "Coding", "AI",
];

const extracurricular = [
    "Ballet", "Taekwondo", "African Drum and Dance",
    "Graphics and Multimedia Design", "Gymnastics", "Violin",
];

const amount = new Intl.NumberFormat("en-US");

function FeeTable({ title, columns, rows }: {
    title: string;
    columns: string[];
    rows: string[][];
}) {
    return (
        <div className="mx-auto max-w-4xl px-4">
            <h2 className="mb-6 text-center text-2xl font-semibold md:text-3xl">{title}</h2>
            <div className="overflow-x-auto rounded-xl bg-white shadow">
                <table aria-label={title} className="w-full text-sm sm:text-base">
                    <thead className="bg-gradient-to-r from-[#1f3648] to-[#2a4b64] text-white">
                        <tr>
                            <th scope="col" className="p-2 text-left sm:p-5">Level</th>
                            {columns.map(column => (
                                <th key={column} scope="col" className="p-2 text-right sm:p-5">{column}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {rows.map(([level, ...fees]) => (
                            <tr key={level}>
                                <th scope="row" className="p-2 text-left font-medium sm:p-5">{level}</th>
                                {fees.map((fee, index) => (
                                    <td key={columns[index]} className="p-2 text-right tabular-nums sm:p-5">{fee}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export const metadata: Metadata = {
    title: "Tuition & Fees",
    description: `Admission, tuition, learning materials, meals and activities for the ${academicYear} academic year at TechTots International School.`,
};

export default function Page() {
    return (
        <main className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative flex items-center justify-center py-20 min-h-96 h-full overflow-hidden bg-[url('/images/techtots1.png')] bg-cover bg-center">
                <div className="absolute inset-0 bg-black/70" />
                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto space-y-8 text-center">
                        <div className="inline-flex bg-white/30 items-center gap-2 px-4 py-2 text-sm font-medium rounded-full">
                            <SparklesIcon className="size-4 text-white" />
                            <span className="text-white">Our Tuition & Fees</span>
                        </div>
                        <h1 className="text-4xl font-bold leading-tight text-white font-heading md:text-5xl">
                            Fee Structure – {academicYear} Academic Year
                        </h1>
                    </div>
                </div>
            </section>


            <section className="bg-white">

                {/* Admission Fee */}
                <div className="relative bg-[#f1f8fd] py-12">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
                            📝 Admission Fee
                        </h2>
                        <div className="p-6 bg-white rounded-xl shadow inline-block">
                            <h3 className="text-xl font-bold mb-2">$500</h3>
                            <p className="text-gray-700">
                                This is a one-time non-refundable admission fee payable upon
                                confirmation of enrolment.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-[#fbf5ef] py-12">
                    <FeeTable
                        title="Tuition Fees (USD)"
                        columns={["Per term", "Annual"]}
                        rows={tuition.map(({ level, term, annual }) => [
                            level, `$${amount.format(term)}`, `$${amount.format(annual)}`,
                        ])}
                    />
                </div>

                {/* Discounts & Incentives */}
                <div className="relative bg-[#f1f8fd] py-12">
                    <div className="max-w-6xl mx-auto px-4">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-10 text-center">
                            💡 Family Tuition Benefits
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="p-6 bg-white rounded-xl shadow hover:scale-105 hover:shadow-lg transition">
                                <h3 className="font-bold mb-3">Sibling Tuition Benefit</h3>
                                <p>Families with more than one child enrolled at TechTots may enjoy the following tuition benefits:</p>
                                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                                    <li>Second child: 5% discount on tuition</li>
                                    <li>Third child (and subsequent children): 10% discount on tuition</li>
                                </ul>
                                <h3 style={{ marginTop: "20px", fontWeight: 600, fontSize: "14px" }}>
                                    NOTE: This benefit applies to tuition fees only and is calculated per child, per term.
                                </h3>
                            </div>
                            <div className="p-6 bg-white rounded-xl shadow hover:scale-105 hover:shadow-lg transition">
                                <h3 className="font-bold mb-3">Annual Payment Benefit</h3>
                                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                                    <li>
                                        Families who choose to pay the full academic year tuition upfront receive an additional 8% tuition benefit.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#fbf5ef] py-12">
                    <FeeTable
                        title="Learning Materials"
                        columns={["Annual fee (GH₵)"]}
                        rows={materials.map(({ level, annual }) => [level, amount.format(annual)])}
                    />
                </div>

                <div className="bg-[#f1f8fd] py-12">
                    <FeeTable
                        title="Feeding per Term (GH₵)"
                        columns={["Lunch", "Breakfast"]}
                        rows={meals.map(({ level, lunch, breakfast }) => [
                            level, amount.format(lunch), amount.format(breakfast),
                        ])}
                    />
                </div>

                <section id="activities" className="scroll-mt-28 py-12">
                    <div className="mx-auto max-w-6xl px-4 text-center">
                        <h2 className="mb-3 text-2xl font-semibold md:text-3xl">Enrichment Programmes</h2>
                        <p className="mb-6">These activities are part of the curriculum at <strong>no extra fee</strong>.</p>
                        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                            {included.map(activity => (
                                <li key={activity} className="rounded-xl bg-[#f1f8fd] p-4">{activity}</li>
                            ))}
                        </ul>
                        <h2 className="mb-3 mt-12 text-2xl font-semibold md:text-3xl">Extracurricular Activities</h2>
                        <p className="mb-6">These activities run from <strong>3:30 pm to 4:30 pm</strong> for an additional fee.</p>
                        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {extracurricular.map(activity => (
                                <li key={activity} className="rounded-xl bg-[#fbf5ef] p-4">{activity}</li>
                            ))}
                        </ul>
                        <p className="mt-8 italic">
                            Participation in Weekend (Saturday & Sunday) Wonderlab programmes
                            is at <strong>30% discount</strong> for TechTots.
                        </p>
                    </div>
                </section>

                {/* Important Notes */}
                <div className="max-w-6xl mx-auto px-4 pb-12 text-center">
                    <h2 className="text-2xl md:text-3xl font-semibold mb-6">
                        ⚠️ Important Notes
                    </h2>
                    <div className="bg-[#fff8e6] p-6 rounded-xl shadow text-left max-w-3xl mx-auto">
                        <ul className="list-disc pl-5 space-y-2 text-gray-700">
                            <li>Fees may be paid in Ghana cedis (GH₵) or US Dollars ($).</li>
                            <li>
                                Tuition fees are payable before the beginning of each term unless the annual payment option is selected.
                            </li>
                            <li>Learning materials and feeding fees are separate from tuition.</li>
                            <li>
                                The school reserves the right to review fees periodically.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="max-w-6xl mx-auto px-4 py-12 text-center">
                    <h2 className="text-2xl md:text-3xl font-semibold mb-6">
                        📍 Contact Information
                    </h2>
                    <p className="text-gray-700 font-semibold">
                        Location: GG 232-3777, GRIDCO Avenue, Pokuase – Accra <br />
                        📞 +233 25 612 4133 | ✉️ admission@techtots.edu.gh <br />
                        🌐 www.techtots.edu.gh <br />
                        📱 Social Media: @techtotsgh (Instagram, TikTok, Facebook)
                    </p>
                </div>


                
            </section>



        </main>

    );
}
