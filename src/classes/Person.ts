import type Role from "./Role.ts";
export default class Person {
    mail: string;
    uuid: string;
    role: Role;
    
    constructor(mail: string, role: Role = { name: "user" }, uuid?: string) {
        this.mail = mail;
        this.role = role;
        this.uuid = uuid || crypto.randomUUID();
    }

    getBoardList() {
        // Implementation for getting board list
    }
}