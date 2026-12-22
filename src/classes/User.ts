import Person from "./Person.ts";
import type Role from "./Role.ts";

class User extends Person {
    password: string;
    salt: string;

    constructor(mail: string, role: Role = { name: "user" }, uuid: string, password: string,  salt: string) {
        super(mail, role, uuid);
        this.password = password;
        this.salt = salt;
    }

  getPerson(): Person {
    return new Person(this.mail, this.role, this.uuid);
  }
  
  
}
export default User;
