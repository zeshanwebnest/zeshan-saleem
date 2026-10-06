'use client'
import Link from "next/link"
import { useState } from "react"
import { projectCategories, projectCategorySlug, projectImage, projects } from "@/util/portfolio-data"

interface PortfolioFilterProps {
	// Show at most this many projects in each view (used on the home page; /work shows all)
	limit?: number
}

export default function PortfolioFilter({ limit }: PortfolioFilterProps) {
	const [filterKey, setFilterKey] = useState<string>("*")

	const activeBtn = (value: string) => (value === filterKey ? "active btn btn-md btn-filter mb-2 me-2 text-uppercase" : "btn btn-md btn-filter mb-2 me-2 text-uppercase")

	const matchingProjects = filterKey === "*" ? projects : projects.filter((project) => projectCategorySlug(project.category) === filterKey)
	const visibleProjects = limit ? matchingProjects.slice(0, limit) : matchingProjects

	return (
		<>

			<div className="container">
				<div className="text-start">
					<div className="button-group filter-button-group filter-menu-active">
						<button className={activeBtn("*")} onClick={() => setFilterKey("*")}>All Projects</button>
						{projectCategories.map((category) => {
							const key = projectCategorySlug(category)
							return (
								<button key={key} className={activeBtn(key)} onClick={() => setFilterKey(key)}>{category}</button>
							)
						})}
					</div>
				</div>
				<div className="row masonry-active justify-content-start mt-6">
					{visibleProjects.map((project) => (
						<div key={project.url} className="filter-item col-lg-4 col-md-6 col-12">
							<div className="project-item h-100 d-flex flex-column rounded-4 overflow-hidden p-3 bg-white">
								<a href={project.url} target="_blank" rel="noopener noreferrer" className="d-block rounded-3 overflow-hidden position-relative bg-linear-2" style={{ aspectRatio: "16 / 10" }}>
									<span className="position-absolute top-50 start-50 translate-middle text-center px-3">
										<span className="d-block fs-4 fw-semibold text-white text-break">{project.domain}</span>
										<span className="d-block fs-6 text-white-50">{project.category}</span>
									</span>
									<img
										src={projectImage(project)}
										alt={`${project.domain} website preview`}
										loading="lazy"
										className="position-absolute top-0 start-0 w-100 h-100"
										style={{ objectFit: "cover", objectPosition: "top" }}
										onError={(event) => {
											event.currentTarget.style.display = "none"
										}}
									/>
								</a>
								<div className="d-flex align-items-center mt-3">
									<a href={project.url} target="_blank" rel="noopener noreferrer" className="project-card-content" style={{ minWidth: 0 }}>
										<h3 className="fw-semibold fs-5 mb-1 text-truncate">{project.domain}</h3>
										<p className="mb-0">{project.category}</p>
									</a>
									<a href={project.url} target="_blank" rel="noopener noreferrer" className="project-card-icon icon-shape ms-auto icon-md rounded-circle flex-shrink-0">
										<i className="ri-arrow-right-up-line" />
									</a>
								</div>
							</div>
						</div>
					))}
				</div>
				{limit && matchingProjects.length > limit && (
					<p className="text-300 text-center mt-6 mb-0">
						Showing {limit} of {matchingProjects.length} projects.{" "}
						<Link href="/work" className="text-primary-1 fw-semibold">See all projects</Link>
					</p>
				)}
			</div>
		</>
	)
}
