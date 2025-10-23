type Skywalker = {
  type: string;
  name: string;
  father: string | null;
  isDark?: boolean;
};

const Luke: Skywalker = {
	type: "jedi",
	name: "Luke",
	father: "Anakin"
}

const Wader: Skywalker = {
	type: "sith",
	name: "Wader",
	father: null,
	isDark: true
}