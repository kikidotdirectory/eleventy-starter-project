/** convert date string to mon 00, 0000. */
export const toMedDate = dateString => {
	const date = new Date(dateString);
	return date
		.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric",
		})
		.toLowerCase();
}

