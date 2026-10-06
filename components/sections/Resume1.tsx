
import Link from "next/link"
import { education, experience, highlights, profile, projectCategories, projects, responsibilities, skills } from "@/util/portfolio-data"

export default function Resume1() {
	const breakdown = projectCategories.map((category) => ({
		category,
		count: projects.filter((project) => project.category === category).length,
	}))

	return (
		<>

			<section id="resume" className="section-resume-1 position-relative pt-150 overflow-hidden" data-background="assets/imgs/projects/projects-1/background.png">
				<div className="container">
					<div className="row align-items-end">
						<div className="col-lg-7 me-auto">
							<h3 className="ds-3 mt-3 mb-3 text-primary-1">My Resume</h3>
							<span className="fs-5 fw-medium text-200">
								My education and work experience building and managing
								<br />
								WordPress and Shopify websites for businesses.
							</span>
						</div>
						<div className="col-lg-auto">
							<Link href={profile.resumeUrl} className="btn btn-gradient mt-lg-0 mt-5 ms-lg-auto" target="_blank">
								Download CV
								<i className="ri-download-line ms-2" />
							</Link>
						</div>
					</div>
					<div className="row mt-6">
						<div className="col-lg-6 col-12 mb-lg-0 mb-6">
							<div className="resume-card p-lg-6 p-4 h-100 d-flex flex-column">
								<div className="resume-card-header d-flex align-items-end">
									<img className="border-linear-1 border-3 pb-2 pe-2" src="/assets/imgs/resume/resume-1/icon-1.svg" alt="" />
									<h3 className="fw-semibold mb-0 border-bottom border-600 border-3 pb-2 w-100">Education</h3>
								</div>
								<div className="resume-card-body">
									{education.map((item) => (
										<div key={item.degree} className="resume-card-item px-4 py-3 mt-5">
											<p className="fw-extra-bold text-linear-1 mb-2">{item.period}</p>
											<h5>{item.degree}</h5>
											<p className="text-300 mb-0">{item.school}</p>
											<p className="text-400 mb-0">{item.location}</p>
										</div>
									))}
								</div>
								<div className="resume-card-item px-4 py-3 mt-5">
									<h5 className="mb-3">Key highlights</h5>
									<ul className="list-unstyled mb-0">
										{highlights.map((highlight) => (
											<li key={highlight} className="d-flex align-items-start gap-2 mb-2 text-300">
												<i className="ri-checkbox-circle-line text-primary-1 mt-1" />
												<span>{highlight}</span>
											</li>
										))}
									</ul>
								</div>
								<div className="resume-card-item px-4 py-3 mt-5">
									<h5 className="mb-3">What I do</h5>
									<ul className="list-unstyled mb-0">
										{responsibilities.map((item) => (
											<li key={item} className="d-flex align-items-start gap-2 mb-2 text-300">
												<i className="ri-checkbox-circle-line text-primary-1 mt-1" />
												<span>{item}</span>
											</li>
										))}
									</ul>
								</div>
								<div className="resume-card-item px-4 py-3 mt-5">
									<h5 className="mb-3">Tools I work with</h5>
									<div className="d-flex flex-wrap gap-2">
										{skills.map((skill) => (
											<span key={skill.name} className="badge rounded-pill bg-900 border text-300 fs-6 fw-medium px-3 py-2">{skill.name}</span>
										))}
									</div>
								</div>
								<div className="resume-card-item px-4 py-3 mt-5">
									<h5 className="mb-3">Projects by platform</h5>
									{breakdown.map(({ category, count }) => (
										<div key={category} className="mb-3">
											<div className="d-flex justify-content-between text-300 mb-1">
												<span>{category}</span>
												<span className="fw-semibold">{count}</span>
											</div>
											<div className="bg-900 border rounded-pill" style={{ height: 8 }}>
												<div className="bg-linear-2 rounded-pill h-100" style={{ width: `${(count / projects.length) * 100}%` }} />
											</div>
										</div>
									))}
								</div>
							</div>
						</div>
						<div className="col-lg-6 col-12">
							<div className="resume-card p-lg-6 p-4 h-100 d-flex flex-column">
								<div className="resume-card-header d-flex align-items-end">
									<img className="border-linear-1 border-3 pb-2 pe-2" src="/assets/imgs/resume/resume-1/icon-2.svg" alt="" />
									<h3 className="fw-semibold mb-0 border-bottom border-600 border-3 pb-2 w-100">Experience</h3>
								</div>
								<div className="resume-card-body">
									{experience.map((item) => (
										<div key={`${item.company}-${item.period}`} className="resume-card-item px-4 py-3 mt-5">
											<p className="fw-extra-bold text-linear-1 mb-2">{item.period}</p>
											<h5>{item.role}</h5>
											<p className="text-300 mb-2">
												{item.company}
												{item.location && <span className="text-400"> · {item.location}</span>}
											</p>
											{item.points.length > 0 && (
												<ul className="text-400 mb-2 ps-4">
													{item.points.map((point) => (
														<li key={point} className="mb-1">{point}</li>
													))}
												</ul>
											)}
											{item.website && (
												<a href={item.website} target="_blank" rel="noopener noreferrer" className="text-primary-1 fs-6 text-break">
													{item.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
												</a>
											)}
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="scroll-move-right position-relative pb-160 pt-lg-150">
					<div className="d-flex align-items-center gap-5 wow img-custom-anim-top position-absolute top-50 start-50 translate-middle">
						<h3 className="stroke fs-150 text-uppercase text-white">WordPress . Shopify . PHP</h3>
					</div>
				</div>
			</section>

		</>
	)
}
