type CommonUserType = {
  name: string;
  age?: number;
  contacts?: {
    phone: string;
  };
};

const firstUser: CommonUserType = {
	name: "alex",
	age: 34
}

const secondUser: CommonUserType = {
	name: "mary",
	contacts: {
		phone: "123321"
	}
}