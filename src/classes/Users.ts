import User from "./User.ts";
import userlist from "../config/users.json" with { type: "json" };
import type Role from "./Role.ts";
import type Person from "./Person.ts";
class Users {
    users: User[]=[];

  constructor() {
    this.users
    for (const user of userlist) {
      this.users.push(Object.assign(Object.create(User.prototype), user));
    }
    //this.users = userlist as unknown as User[];
  }

  async login(mail: string, password: string): Promise<Person | false> {
   return await this.testPassword(mail, password);
  }
  
 async  testPassword(mail: string, password: string): Promise<Person | false> {
    const user = this.users.find((u: User) => u.mail === mail);
    if (!user) { await new Promise(resolve => setTimeout(resolve, 1000)); return false; }
    const hashedPassword = await this.hashPassword(password, user.salt);
    if (user && user.password === hashedPassword) {
      return user.getPerson();
    }
    await new Promise(resolve => setTimeout(resolve, 1000)); return false;
  }

  async addUser(mail: string, role: Role, password: string): Promise<void> {
    const uuid = crypto.randomUUID();
    const salt = crypto.randomUUID();
    const hashedPassword = await this.hashPassword(password, salt);
    const newUser = new User(mail, role, hashedPassword, uuid, salt);
    this.users.push(newUser);
  }

  async hashPassword(password: string, salt: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + salt);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");
  }
}

const users = new Users();
export default users;