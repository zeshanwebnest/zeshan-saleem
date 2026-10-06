// Single source of truth for portfolio content.
// Profile, experience, education, skills and services come from the resume.
// Projects come from the portfolio Google Sheet (one entry per unique site).

export type ProjectCategory = "WordPress" | "Shopify" | "Local Websites" | "Custom + Laravel"

export interface Project {
	domain: string
	url: string
	category: ProjectCategory
}

export const profile = {
	name: "Zeshan Saleem",
	headline: "Senior WordPress Developer & Shopify Developer",
	summary:
		"Senior WordPress Developer with three years of experience in PHP and WordPress/Shopify development. Proficient in Quality Assurance, HTML5, CSS3, Bootstrap, JavaScript, jQuery, and PHP. Passionate about crafting world-class websites and web applications.",
	yearsOfExperience: 3,
	email: "zeshanwebnest@gmail.com",
	phone: "+92 309 0155045",
	address: "Muslim Town, Faiz Road, Lahore, Pakistan",
	linkedin: "https://www.linkedin.com/in/zeshan-saleem-khiljee/",
	resumeUrl: "/assets/resume.pdf",
	photo: "/assets/imgs/hero/hero-1/zeshan-saleem-web-developer.jpg",
}

export const experience = [
	{
		role: "CMS Developer & Associate Team Lead",
		company: "Dynamasstech (NESTP COLLABS)",
		location: "",
		period: "Sep 2025 - Present",
		points: ["Senior CMS Developer, responsible for website development and management"],
		website: "https://linktr.ee/dynamasstech",
	},
	{
		role: "WordPress Developer & Website Manager",
		company: "Pakchamp Marketing",
		location: "Lahore, Pakistan",
		period: "Sep 2024 - Present",
		points: ["Senior WordPress developer responsible for custom development, website development and management"],
		website: "https://pakchamp.com/",
	},
	{
		role: "WordPress Developer & Website Manager (Remote)",
		company: "Autofocuss Marketing",
		location: "Mumbai, India",
		period: "Jun 2024 - Present",
		points: ["Senior WordPress Developer, responsible for website development and management"],
		website: "https://autofocuss.in/",
	},
	{
		role: "WordPress Developer & Website Manager (Remote)",
		company: "Invest Loft - Buy & Sell Profitable Websites",
		location: "Rahim Yar Khan, Punjab, Pakistan",
		period: "Jul 2023 - Jul 2024",
		points: ["Website development", "Website management"],
		website: "https://investloft.club/",
	},
	{
		role: "WordPress Developer",
		company: "C-Zone",
		location: "Rahim Yar Khan, Punjab, Pakistan",
		period: "Sep 2021 - Sep 2022",
		points: ["Testing the sites", "Website management", "Website development with WordPress"],
		website: "",
	},
]

export const education = [
	{
		degree: "Bachelor in Software Engineering",
		school: "Islamia University of Bahawalpur",
		location: "Rahim Yar Khan, Pakistan",
		period: "Oct 2020 - Jun 2024",
	},
]

// Levels follow the wording in the resume: "Senior" for WordPress/Shopify,
// "Proficient in" for the front-end and PHP list, and "Basic" for Laravel and Express/React.
export const skills = [
	{ name: "WordPress", level: "Advanced", icon: "ri-wordpress-line" },
	{ name: "Shopify", level: "Advanced", icon: "ri-shopping-bag-line" },
	{ name: "PHP", level: "Proficient", icon: "ri-code-s-slash-line" },
	{ name: "HTML5 & CSS3", level: "Proficient", icon: "ri-html5-line" },
	{ name: "JavaScript & jQuery", level: "Proficient", icon: "ri-javascript-line" },
	{ name: "Bootstrap", level: "Proficient", icon: "ri-bootstrap-line" },
	{ name: "Laravel", level: "Basic", icon: "ri-stack-line" },
	{ name: "React JS & Express", level: "Basic", icon: "ri-reactjs-line" },
]

export const otherSkills = ["Quality Assurance", "Web Development", "Domain & Hosting Management", "GHL"]

export const highlights = [
	"Three years of experience in PHP, WordPress and Shopify development",
	"69 websites across WordPress, Shopify, local business and custom Laravel projects",
	"CMS Developer and Associate Team Lead at Dynamasstech",
]

// Day-to-day responsibilities, taken from the work experience entries in the resume
export const responsibilities = [
	"Website development and management for business clients",
	"Custom development and customization with WordPress",
	"Shopify store customization and development",
	"Testing the sites and checking their quality",
	"Domain and hosting management",
]

export const languages = [
	{ name: "Urdu", level: "Full Professional Proficiency", icon: "ri-translate-2" },
	{ name: "English", level: "Limited Working Proficiency", icon: "ri-global-line" },
]

export const services = [
	{
		title: "WordPress Development",
		description: "Custom WordPress websites, from development to customization, for businesses and brands.",
		tags: ["WordPress", "PHP", "Bootstrap", "JavaScript", "jQuery"],
	},
	{
		title: "Shopify Development",
		description: "Shopify store customization and development for online stores.",
		tags: ["Shopify", "HTML5", "CSS3", "JavaScript"],
	},
	{
		title: "Website Management",
		description: "Ongoing management of websites, including testing, quality assurance and domain & hosting management.",
		tags: ["Quality Assurance", "Domain & Hosting"],
	},
	{
		title: "Custom Development",
		description: "Custom web applications and backend work with Laravel, Express and React JS.",
		tags: ["Laravel", "Express", "React JS"],
	},
]

export const projects: Project[] = [
	{ domain: "workstaff360.com", url: "https://workstaff360.com", category: "WordPress" },
	{ domain: "1105social.com", url: "https://1105social.com", category: "Shopify" },
	{ domain: "nazirestate.com", url: "https://nazirestate.com", category: "Local Websites" },
	{ domain: "scoutcourt.com", url: "https://scoutcourt.com", category: "Custom + Laravel" },
	{ domain: "sxrlabs.com", url: "https://sxrlabs.com", category: "WordPress" },
	{ domain: "evoptix.com", url: "https://evoptix.com", category: "Shopify" },
	{ domain: "pakdigitalnews.com", url: "https://pakdigitalnews.com", category: "Local Websites" },
	{ domain: "autofocuss.in", url: "https://autofocuss.in", category: "WordPress" },
	{ domain: "sapphire-hair.ca", url: "https://sapphire-hair.ca", category: "Shopify" },
	{ domain: "pakreport.pk", url: "https://pakreport.pk", category: "Local Websites" },
	{ domain: "autofocuss.com", url: "https://autofocuss.com", category: "WordPress" },
	{ domain: "rooted-state.com", url: "https://rooted-state.com", category: "Shopify" },
	{ domain: "pakistanstories.pk", url: "https://pakistanstories.pk", category: "Local Websites" },
	{ domain: "autofocuss.co.uk", url: "https://autofocuss.co.uk", category: "WordPress" },
	{ domain: "raisleep.com.au", url: "https://raisleep.com.au", category: "Shopify" },
	{ domain: "islamicschoolers.com", url: "https://islamicschoolers.com", category: "Local Websites" },
	{ domain: "ugc.autofocuss.in", url: "https://ugc.autofocuss.in", category: "WordPress" },
	{ domain: "the-organic-shilajit.myshopify.com", url: "https://the-organic-shilajit.myshopify.com", category: "Shopify" },
	{ domain: "toyotavigo.com", url: "https://toyotavigo.com", category: "Local Websites" },
	{ domain: "electricmiles.com", url: "https://electricmiles.com", category: "WordPress" },
	{ domain: "elegantlibaas.com", url: "https://elegantlibaas.com", category: "Shopify" },
	{ domain: "snrentp.com", url: "https://www.snrentp.com", category: "Local Websites" },
	{ domain: "shreejiibottle.in", url: "https://shreejiibottle.in", category: "WordPress" },
	{ domain: "theorganicshilajit.com", url: "https://theorganicshilajit.com", category: "Shopify" },
	{ domain: "studiors.in", url: "https://studiors.in", category: "WordPress" },
	{ domain: "evermoregifts.com", url: "https://evermoregifts.com", category: "Shopify" },
	{ domain: "shesecure.co.in", url: "https://shesecure.co.in", category: "WordPress" },
	{ domain: "mazisupplements.com", url: "https://www.mazisupplements.com", category: "Shopify" },
	{ domain: "windsorhandy.com", url: "https://windsorhandy.com", category: "WordPress" },
	{ domain: "ecopure-reinigungen.ch", url: "https://ecopure-reinigungen.ch", category: "Shopify" },
	{ domain: "corva.co.uk", url: "https://corva.co.uk", category: "WordPress" },
	{ domain: "theworldofhsy.com", url: "https://theworldofhsy.com", category: "Shopify" },
	{ domain: "sabakutours.com", url: "https://sabakutours.com", category: "WordPress" },
	{ domain: "ftdsni-ha.myshopify.com", url: "https://ftdsni-ha.myshopify.com", category: "Shopify" },
	{ domain: "quranio.com", url: "https://quranio.com", category: "WordPress" },
	{ domain: "fuzzlpet.com", url: "https://www.fuzzlpet.com", category: "Shopify" },
	{ domain: "easyboba.in", url: "https://easyboba.in", category: "WordPress" },
	{ domain: "fomogoi.com.au", url: "https://www.fomogoi.com.au", category: "Shopify" },
	{ domain: "omanbusinessfinder.com", url: "https://omanbusinessfinder.com", category: "WordPress" },
	{ domain: "danielrazcoaching.com", url: "https://danielrazcoaching.com", category: "Shopify" },
	{ domain: "clearearservices.co.uk", url: "https://clearearservices.co.uk", category: "WordPress" },
	{ domain: "anchilex.com", url: "https://anchilex.com", category: "Shopify" },
	{ domain: "earcare.dynamasstech.com", url: "https://earcare.dynamasstech.com", category: "WordPress" },
	{ domain: "taylortech-assessment-zeshan-saleem.myshopify.com", url: "https://taylortech-assessment-zeshan-saleem.myshopify.com", category: "Shopify" },
	{ domain: "betriebseinrichtung.de", url: "https://www.betriebseinrichtung.de", category: "WordPress" },
	{ domain: "monberoriginal.nl", url: "https://monberoriginal.nl", category: "Shopify" },
	{ domain: "titanlandscapeimprovement.com", url: "https://titanlandscapeimprovement.com", category: "WordPress" },
	{ domain: "step-up.earth", url: "https://step-up.earth", category: "WordPress" },
	{ domain: "microdatatechnologies.com", url: "https://microdatatechnologies.com", category: "WordPress" },
	{ domain: "guttersups.com", url: "https://guttersups.com", category: "WordPress" },
	{ domain: "doctorvivekgaur.com", url: "https://www.doctorvivekgaur.com", category: "WordPress" },
	{ domain: "doctorlavine.com", url: "https://doctorlavine.com", category: "WordPress" },
	{ domain: "usmanbuttcardiologist.com", url: "https://usmanbuttcardiologist.com", category: "WordPress" },
	{ domain: "coremart.co.uk", url: "https://coremart.co.uk", category: "WordPress" },
	{ domain: "swedpakchamber.se", url: "https://swedpakchamber.se", category: "WordPress" },
	{ domain: "industrialpalm.com", url: "https://industrialpalm.com", category: "WordPress" },
	{ domain: "itechsole.com", url: "https://itechsole.com", category: "WordPress" },
	{ domain: "workstaff360.kinsta.cloud", url: "https://workstaff360.kinsta.cloud", category: "WordPress" },
	{ domain: "advokatdoldafel.se", url: "https://advokatdoldafel.se", category: "WordPress" },
	{ domain: "tambi.in", url: "https://tambi.in", category: "WordPress" },
	{ domain: "staging.yusanet-digital.com", url: "https://staging.yusanet-digital.com", category: "WordPress" },
	{ domain: "prestigeride.vercel.app", url: "https://prestigeride.vercel.app", category: "WordPress" },
	{ domain: "trading-website-sooty-beta.vercel.app", url: "https://trading-website-sooty-beta.vercel.app", category: "WordPress" },
	{ domain: "elegantnestinterior.com", url: "https://elegantnestinterior.com", category: "WordPress" },
	{ domain: "sxopehit.vercel.app", url: "https://sxopehit.vercel.app", category: "WordPress" },
	{ domain: "advantage.se", url: "https://advantage.se", category: "WordPress" },
	{ domain: "advokatdoldafel-premium-website.vercel.app", url: "https://advokatdoldafel-premium-website.vercel.app", category: "WordPress" },
	{ domain: "pureclinic.ittechsole.com", url: "https://pureclinic.ittechsole.com", category: "WordPress" },
	{ domain: "copperessentials.com", url: "https://copperessentials.com", category: "WordPress" },
]

export const projectCategories = Array.from(new Set(projects.map((project) => project.category)))

export const projectCategorySlug = (category: ProjectCategory) => category.toLowerCase().replace(/[^a-z]+/g, "-")

// Screenshot of each site, saved under public/assets/imgs/projects/screenshots/ (file name = domain with dots as dashes)
export const projectImage = (project: Project) => `/assets/imgs/projects/screenshots/${project.domain.replace(/^www\./, "").replace(/\./g, "-")}.jpg`
