
'use client'
import CountUp from 'react-countup'
import { experience, profile, projects } from '@/util/portfolio-data'

const stats = [
	{ end: profile.yearsOfExperience, label: 'Years of', sub: 'Experience' },
	{ end: projects.length, label: 'Websites in', sub: 'My Portfolio' },
	{ end: projects.filter((project) => project.category === 'Shopify').length, label: 'Shopify', sub: 'Stores' },
	{ end: experience.length, label: 'Companies', sub: 'Worked With' },
]

export default function Static1() {
	return (
		<>

			<div className="section-static-1 position-relative overflow-hidden z-0 py-8 bg-900">
				<div className="container">
					<div className="inner">
						<div className="row align-items-center justify-content-between">
							{stats.map((stat) => (
								<div key={stat.sub} className="col-lg-auto col-md-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto d-flex align-items-center">
											<span className="ds-3 count text-primary-1 fw-medium my-0">+<CountUp enableScrollSpy={true} end={stat.end} className="odometer ds-1 text-dark fw-semibold" /></span>
											<div className="text-start ms-2">
												<p className="fs-5 mb-0 text-300">{stat.label}</p>
												<p className="fs-5 mb-0 fw-bold">{stat.sub}</p>
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>

		</>
	)
}
