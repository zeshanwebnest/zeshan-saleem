
import Link from "next/link"
import { profile } from "@/util/portfolio-data"

export default function Home1() {
	return (
		<>

			<section className="section-hero-1 position-relative overflow-hidden" style={{ paddingTop: 100, paddingBottom: 100 }}>
				<div className="container position-relative z-3">
					<div className="row align-items-center">
						<div className="col-lg-6 col-md-12">
							<span className="text-dark">👋 Hi there, I'm {profile.name}</span>
							<h1 className="ds-2 mb-3">Senior <span className="text-primary-1">WordPress & Shopify</span> Developer</h1>
							<p className="text-300 mb-6">{profile.summary}</p>
							<Link href={profile.resumeUrl} className="btn btn-gradient me-2" target="_blank">
								Download CV
								<i className="ri-download-line ms-2" />
							</Link>
							<Link href="/#contact" className="btn btn-outline-secondary d-inline-flex align-items-center">
								<span>Hire me</span>
								<i className="ri-arrow-right-line ms-2" />
							</Link>
							<p className="text-400 mt-6 mb-3">+ {profile.yearsOfExperience} years of experience in PHP, WordPress & Shopify</p>
							<div className="d-flex flex-wrap gap-2">
								{["WordPress", "Shopify", "PHP", "Laravel", "React JS"].map((tech) => (
									<span key={tech} className="badge rounded-pill bg-900 border text-300 fs-6 fw-medium px-3 py-2">
										{tech}
									</span>
								))}
							</div>
						</div>
						<div className="col-lg-6 col-md-12 mt-8 mt-lg-0 d-flex justify-content-center">
							<div className="p-2 rounded-4 bg-linear-2 shadow" style={{ maxWidth: "420px", width: "100%" }}>
								<img
									className="w-100 rounded-3 d-block"
									src={profile.photo}
									alt={profile.name}
									style={{ aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "center top" }}
								/>
							</div>
						</div>
					</div>
				</div>
				<div className="position-absolute top-0 start-0 w-100 h-100 filter-invert" data-background="assets/imgs/hero/hero-1/background.png" />
			</section>

		</>
	)
}
