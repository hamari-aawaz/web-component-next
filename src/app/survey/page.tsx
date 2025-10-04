"use client";
import Link from "next/link";
import SurveyForm from "../components/SurveyForm";
import { surveyStore } from "../data/surveyStore";
import SurveyResults from "../components/SurveyResults";
import NavInfoGraphic from "../components/NavInfoGraphic";
import { useState } from "react";

const surveyTitle = "Youth Interactive Survey -( BSYF )";
const surveySubtitle = "Youth — “Think, Question, Act”";
const surveyQuestions = [
	{
		id: "q1",
		text: "The primary root of economic inequality in India?",
		options: [
			"Overpopulation",
			"Unequal control over land, capital and production resources",
			"Lack of education",
			"Administrative inefficiency",
		],
	},
	{
		id: "q2",
		text: "Rapid automation and digitalisation in industries should ideally lead to—",
		options: [
			"Job cuts and higher profits for corporations",
			"Increased pressure on workers to re-skill",
			"Collective demand for redistribution of productivity gains through public welfare",
			"Reduction in industrial output",
		],
	},
	{
		id: "q3",
		text: "The ultimate aim of education in a democratic society should be—",
		options: [
			"Producing skilled manpower for industry",
			"Encouraging creative and questioning citizens who can transform society",
			"Training administrative officers",
			"Strengthening private institutions",
		],
	},
	{
		id: "q4",
		text: "Economic development of a nation is best judged by—",
		options: [
			"GDP and stock market performance",
			"Per-capita income of the middle class",
			"Social equality, access to welfare and dignity of labour",
			"Volume of exports",
		],
	},
	{
		id: "q5",
		text: "Inflation accompanied by stagnant wages primarily benefits—",
		options: [
			"Daily-wage earners",
			"Organised workers",
			"Speculative investors and corporate owners",
			"Middle-class consumers",
		],
	},
	{
		id: "q6",
		text: "In a people-centred economy, youth should—",
		options: [
			"Strive only for individual career success",
			"Form cooperatives and collective enterprises",
			"Depend on foreign employment",
			"Focus solely on government jobs",
		],
	},
	{
		id: "q7",
		text: "What is the most likely impact of privatisation of health and education?",
		options: [
			"Equal access and better quality for all",
			"Decline in corruption in public sector",
			"Exclusion of poor sections and increased inequality",
			"Increased global ranking of institutions",
		],
	},
	{
		id: "q8",
		text: "The most effective way for youth to challenge inequality is to—",
		options: [
			"Wait for reforms from above",
			"Unite across caste, religion and class lines for structural change",
			"Focus on personal skill development only",
			"Participate in social media debates",
		],
	},
	{
		id: "q9",
		text: 'The idea of “self-reliance” (Ātmanirbharta) in a democratic socialist sense means—\nAsk yourself — Self-reliant for whom: the corporations or the people?',
		options: [
			"Promotion of large domestic monopolies",
			"Collective ownership and democratic planning of production",
			"National branding by private corporations",
			"Individual entrepreneurship without regulation",
		],
	},
	{
		id: "q10",
		text: 'In conditions of injustice, remaining neutral means—\nWhen something wrong happens around you and you say nothing — whose side are you really on?',
		options: [
			"Staying peaceful and mature",
			"Supporting the status quo through silence",
			"Maintaining professional discipline",
			"Avoiding political bias",
		],
	},
];

export default function Survey() {
	const [isCompleted, setIsCompleted] = useState(false);

	const handleSubmit = (answers: Record<string, string>) => {
		surveyStore.addResponse(answers);
		setIsCompleted(true);
	};

	return (
		<main className="min-h-screen bg-gradient-to-br from-gray-950 via-red-950 to-gray-950">
			{/* Navigation */}
			<nav className="sticky top-0 z-50 backdrop-blur-md bg-red-950/80 border-b border-red-800">
				<div className="max-w-7xl mx-auto px-2 sm:px-4">
					<div className="flex flex-col sm:flex-row items-center justify-between py-4 gap-4">
						<div className="flex flex-wrap gap-2 sm:gap-4 md:gap-8 justify-center w-full sm:w-auto">
							{["Home", "Survey", "Feedback", "Contact Us"].map((item) => (
								<Link
									key={item}
									href={`/${item === "Home" ? "" : item.toLowerCase().replace(" ", "-")}`}
									className="text-white/90 hover:text-white font-medium transition-all hover:scale-105 px-2 sm:px-3 py-2 rounded-lg hover:bg-red-800/50 text-base sm:text-lg"
								>
									{item}
								</Link>
							))}
						</div>
						<div className="w-full sm:w-auto flex justify-center mt-2 sm:mt-0">
							<NavInfoGraphic />
						</div>
					</div>
				</div>
			</nav>

			<div className="max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-8 bg-gradient-to-b from-transparent to-black/20">
				<section className="space-y-6 sm:space-y-8">
					{/* Header */}
					<div className="text-center space-y-2 sm:space-y-4 px-1 sm:px-2">
						<h1 className="text-xl xs:text-2xl sm:text-4xl md:text-5xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-red-200 to-red-100 break-words">
							{surveyTitle}
						</h1>
						<h2 className="text-base sm:text-xl md:text-2xl text-red-200/80 font-medium break-words">
							{surveySubtitle}
						</h2>
					</div>

					{/* Survey Form / Results Section */}
					<div className="bg-red-950/50 backdrop-blur-sm rounded-2xl shadow-xl border border-red-800/50 p-2 xs:p-4 sm:p-6">
						{!isCompleted ? (
							<SurveyForm
								title={surveyTitle}
								subtitle={surveySubtitle}
								questions={surveyQuestions}
								onSubmit={handleSubmit}
							/>
						) : (
							<div>
								<h2 className="text-lg xs:text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-red-200">Survey Results</h2>
								<div className="grid gap-2 xs:gap-4 sm:gap-8 grid-cols-1 md:grid-cols-2">
									{surveyQuestions.map((q) => (
										<div key={q.id} className="bg-red-900/30 rounded-xl p-2 xs:p-3 sm:p-4">
											<h3 className="font-medium text-red-100 mb-2 sm:mb-4 text-base sm:text-lg">{q.text}</h3>
											{q.options && <SurveyResults questionId={q.id} options={q.options} />}
										</div>
									))}
								</div>
							</div>
						)}
					</div>
				</section>
			</div>
		</main>
	);
}