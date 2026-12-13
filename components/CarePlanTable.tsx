import { pricing, type CarePlatform } from "@/lib/content";

export default function CarePlanTable({ platform, headingId }: { platform: CarePlatform; headingId: string }) {
	return (
		<table className="care-plan-table" aria-labelledby={headingId}>
			<thead>
				<tr>
					<th scope="col">Plan</th>
					<th scope="col">Monthly</th>
					<th scope="col">What’s included</th>
				</tr>
			</thead>
			<tbody>
				{Object.values(pricing.care.tiers).map((tier) => (
					<tr key={tier.name}>
						<th scope="row">{tier.name}</th>
						<td className="care-plan-price">${tier.monthly}/mo</td>
						<td>
							<ul className="plain-list">
								{tier === pricing.care.tiers.basic && <li>{platform.updates}</li>}
								{tier.included.map((item) => <li key={item}>{item}</li>)}
							</ul>
						</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
